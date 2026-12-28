# Python application

FastAPI serves the public site, authenticated content APIs and private studio. Read [admin decisions](../docs/design/admin/README.md) and [operations](../docs/operations/README.md). Runtime state belongs only in ignored `.local/`.

`email_delivery.py` owns the persistent confirmation queue, private preview mode and Gmail STARTTLS sender. The worker runs with the application lifespan; setup and delivery limits are in [email operations](../docs/operations/email/README.md).
