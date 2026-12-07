# 할 일 웹앱 (Flask + localStorage)

할 일을 추가하고, 완료 표시하고, 삭제할 수 있는 간단한 웹앱입니다.
데이터는 서버가 아니라 **브라우저 localStorage**(`todoapp.todos` 키)에 저장됩니다.
그래서 같은 브라우저에서는 새로고침해도 남아 있지만, 다른 브라우저나 다른 PC와는 공유되지 않습니다.

## 폴더 구조

```
todoapp/
├─ app.py              # Flask 서버 (페이지만 내려줌)
├─ requirements.txt    # Flask
├─ templates/index.html
└─ static/
   ├─ app.js           # 추가/완료/삭제 + localStorage 저장
   └─ style.css
```

## 내 PC에서 실행하기 (Windows PowerShell)

1. 폴더로 이동
   ```powershell
   cd "C:\Users\SEC\Desktop\프로젝트\todoapp"
   ```
2. (처음 한 번만) 가상환경 만들기
   ```powershell
   py -3.12 -m venv .venv
   ```
3. (처음 한 번만) Flask 설치
   ```powershell
   .\.venv\Scripts\python.exe -m pip install -r requirements.txt
   ```
4. 서버 실행
   ```powershell
   .\.venv\Scripts\python.exe app.py
   ```
5. 브라우저에서 http://127.0.0.1:5000 접속
6. 끄려면 터미널에서 `Ctrl + C`

## Vercel 배포 참고

서버는 파일에 아무것도 쓰지 않으므로 Vercel의 읽기 전용 파일 시스템에서도 500 에러가 나지 않습니다.
Vercel은 루트의 `app.py`에 있는 Flask `app` 객체를 자동으로 인식합니다.
