import addmyhome from './addmyhome/index'
import addmyhome_xf from './addmyhome_xf/index'
import selecthome from './modules/selecthome'
import selecthome_xf from './modules/selecthome_xf'
import homedetail from './modules/homedetail'
import homedetail_xf from './modules/homedetail_xf'
export default{
    install:Vue=>{
        Vue.component('addmyhome',addmyhome);//申请页-分享按钮前录入未成年子女
        Vue.component('addmyhomexf',addmyhome_xf);//申请页-分享按钮前录入未成年子女
        Vue.component('selecthome',selecthome);//扫码页-扫码进入选择家庭
        Vue.component('selecthomexf',selecthome_xf);//扫码页-扫码进入选择家庭
        Vue.component('homedata',homedetail);//详情页-查看家庭信息
        Vue.component('homedataxf',homedetail_xf);//详情页-查看家庭信息
    }
}