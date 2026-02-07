const express = require('express');
const app = express();
const port = 8080;

// 'public' 폴더의 파일들을 웹사이트의 루트에서 보여줍니다.
app.use(express.static('public'));

// '/api/dog' 주소로 GET 요청이 오면, 실행될 API(주문 접수 창구)
app.get('/api/dog', async (req, res) => {
    // 이 서버는 '웨이터'처럼 행동합니다.
    // 손님(브라우저)의 주문을 받고, 주방(dog.ceo API)에 다시 요청을 보냅니다.
    try {
        // 1. 실제 데이터가 있는 외부 API(주방)에 데이터를 요청하고 기다립니다.
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        // 2. 주방에서 온 응답을 JSON 형태로 변환하고 기다립니다.
        const data = await response.json();
        // 3. 우리가 받은 데이터에서 필요한 정보(data.message)만 꺼내, 
        //    손님(브라우저)이 쓰기 좋은 형태({ imageUrl: ... })로 포장해서 보냅니다.
        res.json({ imageUrl: data.message });
    } catch (error) {
        // 위 과정을 시도하다 에러가 나면 (예: dog.ceo 서버가 아프거나 인터넷 문제)
        // 손님(브라우저)에게 에러가 났다고 알려줍니다.
        console.error('Failed to fetch dog image:', error);
        // res.status(500): "서버 내부에 문제가 생겼다"는 HTTP 상태 코드를 보냅니다.
        res.status(500).json({ error: '외부 API에서 강아지 사진을 가져오는 데 실패했습니다.' });
    }
});

// 8080 포트에서 서버를 실행합니다.
app.listen(port, () => {
    console.log(`Dog API server listening at http://localhost:${port}`);
});