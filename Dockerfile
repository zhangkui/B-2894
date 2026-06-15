# Basis for Python environment
FROM python:3.9-slim

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

# Set work directory
WORKDIR /app

# Install dependencies using Tsinghua mirror
COPY requirements.txt /app/
RUN pip install -i https://pypi.tuna.tsinghua.edu.cn/simple --no-cache-dir -r requirements.txt

# Copy project
COPY . /app/

# Make init.sh executable
RUN chmod +x /app/init.sh

# Expose port
EXPOSE 8000

# Run initialization script
CMD ["sh", "/app/init.sh"]
