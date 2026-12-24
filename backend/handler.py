"""AWS Lambda HTTP API starter. Do not enable before abuse controls and delivery testing."""
import os, re, json, base64
SERVICES = {"Family Counselling", "Individual Counselling", "Couple Counselling", "Child & Adults Counselling", "Relationship Issue Counselling", "Pre-Marital Counselling", "Therapeutic Sessions", "Instrumental Therapy", "Sexual Life Wellness", "Depression & Anxiety Management", "Stress & Anger Management", "Learning Disability Management", "Awareness Programs", "Motivational Sessions", "Not sure yet"}
def response(code, ok=False):
    return {"statusCode":code,"headers":{"Content-Type":"application/json","Cache-Control":"no-store"},"body":json.dumps({"success":ok})}
def handler(event, context):
    try:
        if event.get("requestContext",{}).get("http",{}).get("method")!="POST":
            return response(405)
        raw=event.get("body") or ""
        if len(raw)>6000: return response(400)
        if event.get("isBase64Encoded"): raw=base64.b64decode(raw,validate=True).decode()
        d=json.loads(raw)
        if not isinstance(d,dict): return response(400)
        name,contact,method,service=[d.get(k,"") for k in ("name","contact","contactType","service")]
        if not all(isinstance(v,str) for v in (name,contact,method,service)): return response(400)
        name=name.strip()
        contact=contact.strip()
        if not 2<=len(name)<=80 or not 1<=len(contact)<=120 or any(c in name+contact for c in "\r\n") or d.get("consent") is not True or d.get("website") or service not in SERVICES: return response(400)
        time=d.get("preferredTime","")
        if time not in ("","Morning","Afternoon","Evening"): return response(400)
        if method=="mobile":
            if not re.fullmatch(r"(?:\+91|91|0)?[6-9]\d{9}",contact): return response(400)
            contact="+91"+contact[-10:]
        elif method=="email":
            if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+",contact): return response(400)
        else: return response(400)
    except (ValueError,TypeError,UnicodeError): return response(400)
    mode=os.getenv("NOTIFICATION_MODE","disabled")
    if mode not in ("sns","ses"): return response(503)
    # Callback details only: no counselling category or sensitive medical information in notification.
    message=f"New Brainwiz enquiry. Name: {name}. Contact: {contact}. Preferred time: {time or 'Any time'}."
    try:
        import boto3
        if mode=="sns":
            attrs={"AWS.SNS.SMS.SMSType":{"DataType":"String","StringValue":"Transactional"}}
            for tag,key in [("AWS.MM.SMS.EntityId","DLT_ENTITY_ID"),("AWS.MM.SMS.TemplateId","DLT_TEMPLATE_ID"),("AWS.SNS.SMS.SenderID","SMS_SENDER_ID")]:
                if os.getenv(key): attrs[tag]={"DataType":"String","StringValue":os.environ[key]}
            boto3.client("sns").publish(PhoneNumber=os.environ["BUSINESS_PHONE"],Message=message,MessageAttributes=attrs)
        else:
            boto3.client("ses").send_email(Source=os.environ["SENDER_EMAIL"],Destination={"ToAddresses":[os.environ["OWNER_EMAIL"]]},Message={"Subject":{"Data":"New Brainwiz enquiry"},"Body":{"Text":{"Data":message,"Charset":"UTF-8"}}})
    except Exception:
        # Avoid logging PII, request bodies or provider error messages.
        return response(503)
    return response(200,True)
