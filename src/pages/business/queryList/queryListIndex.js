import notice from '@/components/notice/notice.vue';
export default {
  name:"quertlist",
  components:{
    notice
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
    selected:[]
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
    searchFn2(){},

    searchFn1(){},

    goApplyFn(){},

    goLPBFn(){},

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