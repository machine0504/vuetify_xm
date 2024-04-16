/*平台服务页面配置*/
export const Currency = {
    title:'',
    app: require('./baoji/images/app.png'),
    appSelect: require('./baoji/images/app-select.png'),
    gzh: require('./baoji/images/gzh.png'),
    gzhSelect: require('./baoji/images/gzh-select.png'),
    codeGzh: require('./baoji/images/code-gzh.png'),
    logo: require('./baoji/images/logo-currency.jpg'),
    zhuguan: '',
    zhuban: '',
    beian: "",
    contactAddress: "",
    itemArr: [
        {
            bg: require('./baoji/images/m3.png'),
            text: '信息公示',
            icon: require('./baoji/images/i3.png'),
            width: 28,
            height: 36,
            url: '/noticeList'
        },
        {
            bg: require('./baoji/images/m4.png'),
            text: '资料下载',
            icon: require('./baoji/images/i4.png'),
            width: 33,
            height: 34,
            url: '/tableList'
        },
    ],
}
export const BaoJi = {
    ...Currency,
    codeApp: require('./baoji/images/code-app-currency.png'),
    logo: require('./baoji/images/LOGO.png'),
    title: '宝鸡市不动产公共服务平台',
    zhuguan: '宝鸡市自然资源和规划局',
    zhuban: '宝鸡市不动产登记中心',
    beian: "陕ICP备17010090号-1",
    contactAddress: "陕西省宝鸡市金台区陈仓园市民中心",
    itemArr: [
        {
            bg: require('./baoji/images/m1.png'),
            text: '互联网+一体化登陆',
            icon: require('./baoji/images/i1.png'),
            width: 36,
            height: 36,
            url: window.baseConfig.baseUrl.replace(/ii-ui/g, 'ii/#/')
        },
        {
            bg: require('./baoji/images/m2.png'),
            text: '商品房网上备案系统登陆',
            icon: require('./baoji/images/i2.png'),
            width: 36,
            height: 36,
            url: 'http://61.185.68.162/ytt/'
        },
        {
            bg: require('./baoji/images/m3.png'),
            text: '公示公告',
            icon: require('./baoji/images/i3.png'),
            width: 28,
            height: 36,
            url: '/noticeList'
        },
        {
            bg: require('./baoji/images/m4.png'),
            text: '表格下载',
            icon: require('./baoji/images/i4.png'),
            width: 33,
            height: 34,
            url: '/tableList'
        },
        {
            bg: require('./baoji/images/m5.png'),
            text: '业务进度查询',
            icon: require('./baoji/images/i5.png'),
            width: 27,
            height: 30,
            url: 'http://61.185.68.162/bit-xxzs/xxzs/chax/bzjgcx.asp'
        },
        {
            bg: require('./baoji/images/m6.png'),
            text: '预售合同查询',
            icon: require('./baoji/images/i6.png'),
            width: 24,
            height: 30,
            url: 'http://61.185.68.162/bit-xxzs/xxzs/chax/qfqychaxun.asp'
        },
        {
            bg: require('./baoji/images/m7.png'),
            text: '现售合同查询',
            icon: require('./baoji/images/i7.png'),
            width: 24,
            height: 30,
            url: 'http://61.185.68.162/bit-xxzs/xxzs/chax/xfqychaxun.asp'
        },
        {
            bg: require('./baoji/images/m8.png'),
            text: '预售项目查询',
            icon: require('./baoji/images/i8.png'),
            width: 29,
            height: 28,
            url: 'http://61.185.68.162/bit-xxzs/xmlpzs/webissue.asp'
        },
    ],

}

export const Beihai = {
    ...Currency,
    codeApp: require('./baoji/images/code-app-download.jpg'),
    logo: require('./baoji/images/logo-beihai.png'),
    codeGzh: require('./baoji/images/code-gzh-beihai.jpg'),
    title: '北海市房地产交易中心',
}

export const Yanan = {
    ...Currency,
    codeApp: require('./baoji/images/code-app-currency.png'),
    codeGzh: require('./baoji/images/code-gzh-yanan.jpg'),
    title: '延安市自然资源局',
}

export const YanCheng = {
    ...Currency,
    codeApp: require('./baoji/images/code-app-currency.png'),
    logo: require('./baoji/images/logo-bit.png'),
    title: '盐城一体化数字平台',
}

export const TongLing = {
    ...Currency,
    codeApp: require('./baoji/images/code-app-currency.png'),
    title: '铜陵不动产公共服务平台',
}

export const JiYuan = {
    ...Currency,
    codeApp: require('./baoji/images/code-app-currency.png'),
    logo: require('./baoji/images/logo-jiyuan.jpg'),
}

export const HePu = {
    ...Currency,
		codeApp: require('./baoji/images/code-app-currency.png'),
    logo: require('./baoji/images/logo-beihai.png'),
    codeGzh: '',
    title: '合浦县住房和城乡建设局',
}