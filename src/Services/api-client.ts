import axios from 'axios';
export default axios.create({
    baseURL:'https://api.rawg.io/api',
    params:{
        key:'b4cd869745b24011abffdf13c66c7bfb'
    }
})