
//！！！！注意！！！！！！
//除了baseUrl 其他的不要修改 谢谢

const baseUrlProcess = 'http://111.38.12.221/ii-ui';
// const baseUrl = 'http://yth.tlsbdc.cn/ii-ui';
const baseUrl = 'http://192.168.125.4:8080/ii-ui';
//const baseUrl = 'http://192.168.125.21:8888/ii-ui';
//亚马逊
//const baseUrl = 'http://52.81.9.94:30888/ii-ui'

export const baseconf = {
	sysid: "yth",
	login:'amazon' //amazon亚马逊 自己系统的登录（face++) //wanshitong 皖事通单点登录
};

export default {
	baseUrl,
	baseconf,
	baseUrlProcess
}
