from flask import Flask, render_template

# 할 일 데이터는 서버에 저장하지 않고 브라우저 localStorage에 저장합니다.
# 서버는 페이지(HTML/CSS/JS)만 내려주므로 Vercel 같은 서버리스 환경에서도 그대로 동작합니다.
app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html")


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
