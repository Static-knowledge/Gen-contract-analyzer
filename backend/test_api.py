from httpx import Client, ASGITransport
from main import app
import os

# Use httpx.Client directly to avoid starlette.TestClient version mismatch with newer httpx
transport = ASGITransport(app=app)
client = Client(transport=transport, base_url="http://test")

def test_read_main():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Legal GenAI Assistant API is running"}
    print("Root endpoint verified.")

def test_upload():
    # Create dummy file
    with open("test.txt", "w") as f:
        f.write("This agreement contains a termination clause. The Service Provider shall indemnify the Client.")
    
    with open("test.txt", "rb") as f:
        # Note: httpx uses 'files' argument similarly, but exact structure can vary. 
        # Using simple tuple format (filename, content, content_type)
        response = client.post("/api/upload", files={"file": ("test.txt", f, "text/plain")})
    
    assert response.status_code == 200
    json_resp = response.json()
    assert json_resp["status"] == "success"
    assert json_resp["analysis"]["risk_metrics"]["high_risk_count"] >= 0 # Just check structure
    print("Upload endpoint verified.")
    print(f"Risk Score: {json_resp['analysis']['risk_metrics']['overall_score']}")
    
    os.remove("test.txt")

if __name__ == "__main__":
    test_read_main()
    test_upload()
