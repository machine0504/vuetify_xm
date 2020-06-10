import {http} from '../../common/http'
export default function getRegisterData(){
    http.post('/v1/user/register')
}