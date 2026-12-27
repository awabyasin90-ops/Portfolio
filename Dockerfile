FROM node:22-slim AS assets
WORKDIR /src
COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY scripts/build.mjs scripts/build.mjs
RUN npm run build
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app ./app
COPY data ./data
COPY scripts ./scripts
COPY --from=assets /src/app/static/vendor ./app/static/vendor
RUN useradd -m portfolio && mkdir -p /data && chown portfolio /data
USER portfolio
ENV PORTFOLIO_DATA=/data
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
