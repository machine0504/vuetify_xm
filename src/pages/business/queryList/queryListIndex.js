import notice from '@/components/notice/notice.vue';
import moneytest from '@/components/moneyTest/moneyTest.vue'
export default {
  name:"quertlist",
  components:{
    notice,
    moneytest
  },
  data(){
      return {
        versionType: window.baseConfig.versionType,
        listData: [{
          grqch:'王王',
          zl:'市区都新区野丁村二,三组向阳秀水家园10栋806室',
          sfcf:'否',
          sfdy:'否',
          hdjdydm:'否',
          ghyt:"车库"
        }],
        showSelect: false,
        searchData: {
            grqch: '',
            dqdwlb: '',
            zjhm: '',
            zl: ''
        },
        ywdy: {
            hddy:{
                llywmc:'存量房',
                sjywmc:'测试'
            }
        },
        listLoad: false,
        headers: [
        { text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
        { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
        { text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
        { text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
        { text: '是否已落宗', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdjdydm' },
        { text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
        { text: '备注', align: 'center', sortable: false, class: 'bit-table-header', value: 'bz' },
        { text: '是否抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcjdyyw' },
        { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '10%', value: 'btns' }
      ],

        pageData: {
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
		},
    selected:[],
    moneyTesta:false
      }
  },
  mounted(){
    for(let i =0;i<9;i++){
      this.listData.push(this.listData[0])
    }
   
  },
  methods:{
    async pullLoadingFn() {
        if (this.$bit.deviceType == 'PC') {
            
        }else{

        }
    },
    ceshibox(show){
      this.moneyTesta = show
    },
    searchFn2(){
      
      this.moneyTesta = true
    },

    searchFn1(){},

    goApplyFn(){},

    goLPBFn(){},
    debn(fn,delay){
      let a= null
      return function te(delay,fn) {
        if(a){ 
          
          a=setTimeout(()=>{fn()},delay)
        }else{
          a=setTimeout(()=>{fn()},delay)
        }
      }
    },
    goApplyFn1(){
      console.log('a')
      let a = true
       if(a){
         return false
       }
      console.log('ccc')
    },

  }
}