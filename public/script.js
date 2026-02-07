// 필요한 HTML 요소들을 미리 찾아옵니다.
const img = document.getElementById('dog-img'); // 강아지 사진이 보일 이미지 태그
const btn = document.getElementById('next-btn'); // '다음 강아지' 버튼

// 우리 서버에 강아지 사진을 요청해서 화면에 보여주는 함수
async function loadDog() {
    try {
        // 1. 우리 서버의 '/api/dog' 주소로 데이터를 요청하고, 응답이 올 때까지 기다립니다.
        const response = await fetch('/api/dog');
        // 2. 응답받은 데이터를 JSON 형태로 변환하고, 끝날 때까지 기다립니다.
        const data = await response.json();
        // 3. 데이터 안의 이미지 주소(imageUrl)를 img 태그의 src 속성에 넣어줍니다.
        img.src = data.imageUrl;
    } catch (error) {
        // 위 과정을 시도하다 에러가 나면, 콘솔에 에러 메시지를 보여줍니다.
        console.error('강아지를 불러오는데 실패했습니다:', error);
    }
}

// '다음 강아지' 버튼을 누르면 loadDog 함수가 실행됩니다.
btn.onclick = loadDog;

// 페이지가 처음 열릴 때, 첫 강아지 사진을 보여주기 위해 함수를 바로 실행합니다.
loadDog();