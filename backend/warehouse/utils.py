import random
from io import BytesIO
from PIL import Image, ImageDraw, ImageFont
import base64
from Crypto.PublicKey import RSA
from Crypto.Cipher import PKCS1_OAEP
from Crypto.Hash import SHA256

# Global keys for the session (in a production app, these might be persisted or managed differently)
_private_key = None
_public_key = None

def get_rsa_keys():
    """Generates or retrieves the RSA key pair."""
    global _private_key, _public_key
    if _private_key is None:
        key = RSA.generate(1024) # 1024 is sufficient for demo/transient use
        _private_key = key.export_key().decode()
        # Ensure it's in SPKI/PKCS#8 format for SubtleCrypto if possible, 
        # but pycryptodome's export_key(format='PEM') is usually PKCS#1 or PKCS#8.
        # Actually export_key() defaults to PKCS#8 for RSA.
        _public_key = key.publickey().export_key().decode()
    return _private_key, _public_key

def decrypt_password(encrypted_password_b64):
    """Decrypts a base64 encoded RSA-encrypted password using OAEP."""
    try:
        priv_key_str, _ = get_rsa_keys()
        rsakey = RSA.importKey(priv_key_str)
        cipher = PKCS1_OAEP.new(rsakey, hashAlgo=SHA256)
        encrypted_data = base64.b64decode(encrypted_password_b64)
        decrypted = cipher.decrypt(encrypted_data)
        return decrypted.decode('utf-8')
    except Exception as e:
        print(f"Decryption error: {e}")
        return None

def generate_captcha():
    """Generates a simple arithmetic captcha image and its answer."""
    num1 = random.randint(1, 10)
    num2 = random.randint(1, 10)
    operator = random.choice(['+', '-', '*'])
    
    if operator == '+':
        answer = num1 + num2
    elif operator == '-':
        if num1 < num2: num1, num2 = num2, num1
        answer = num1 - num2
    else:
        answer = num1 * num2
        
    text = f"{num1} {operator} {num2} = ?"
    
    # Create image
    img = Image.new('RGB', (120, 40), color=(0, 20, 50)) # Deep blue Sci-fi bg
    draw = ImageDraw.Draw(img)
    
    # Add some "noise" for Sci-fi look
    for i in range(5):
        draw.line([(random.randint(0, 120), random.randint(0, 40)), 
                   (random.randint(0, 120), random.randint(0, 40))], 
                  fill=(0, 100, 255), width=1)

    # Use default font or simple one
    try:
        font = ImageFont.load_default()
    except:
        font = None
        
    draw.text((10, 10), text, fill=(0, 255, 255)) # Cyan text
    
    buffered = BytesIO()
    img.save(buffered, format="PNG")
    img_str = base64.b64encode(buffered.getvalue()).decode()
    
    return img_str, str(answer)
