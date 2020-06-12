<template>
    <v-container>
      <v-row no-gutters>

        <v-overlay :value="overlay">
            <v-card dense>
                <v-img
                src="@/assets/overlayImg.jpg"
                class=""
                width="340"
                >
                <v-row no-gutters>
                    <v-col align-self="start">
                        <v-img src="@/assets/applogo1.gif" width="110" style=""></v-img>
                    </v-col>
                    <v-col align-self="end">
                        <v-btn
                            style="float:right;"
                            icon
                            @click="overlay = false"
                        >
                            <v-icon>mdi-close</v-icon>
                        </v-btn>
                    </v-col>
                </v-row>

                <v-row no-gutters align="end">
                    <v-spacer></v-spacer>
                    <v-col cols="10" style="color:#ffffff;background-color: #18181850;border-radius:15px;" class="pa-7">
                        一体化平台已与多家政府机构及银行部门达成合作协议，只为让您在卖房的过程更加省心，省力
                    </v-col>
                    <v-spacer></v-spacer>
                </v-row>

                <v-row no-gutters style="position:absolute;right:0;bottom:0;">
                    <v-col>
                        <v-btn  outlined color="#ffffff" ripple center @click="csFn">点击卖房</v-btn>
                    </v-col>
                </v-row>
                </v-img>
            </v-card>


        </v-overlay>
 
        <v-col cols="12">
            <v-form>
                <v-row cols="12" class="pa-6 headerImg">
                    <v-col>
                        <h3 class="text-center" style="color:#ffffff">安全、高效、便捷，只为给您最优质的服务</h3>
                    </v-col>
                </v-row>
                <v-row>
                    <v-col cols="4" align="center" justify="center" v-for="(item,k) in initeTypeArray" :key="k">
                        <v-card width="50" height="50" :color="cardColors[k]" style="margin-bottom:2px;">
                            <v-icon color="#ffffff" size="50">{{iconNames[k]}}</v-icon>
                        </v-card>
                        <span>{{item.name}}</span>
                    </v-col>

                    <v-col cols="4" align="center" justify="center">
                        <v-card width="50" height="50" color="#8623d6" style="margin-bottom:2px;" @click="openDialog">
                            <v-icon color="#ffffff" size="50">mdi-view-grid-plus</v-icon>
                        </v-card>
                        <span>更多</span>
                    </v-col>
                </v-row>

                <YeWu class="mt-5" />
            </v-form>
        </v-col>
      </v-row>


    <v-dialog v-model="dialog" fullscreen hide-overlay transition="fab-transition">
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="closeDialog">
            <v-icon>mdi-close</v-icon>
          </v-btn>
          <v-toolbar-title>更多</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-toolbar-items>
            <v-btn dark text @click="updateShow = true; showOkBt = true">编辑</v-btn>
            <v-btn dark text @click="updateOk" v-if="showOkBt">确定</v-btn>
          </v-toolbar-items>

        </v-toolbar>
        <v-list three-line subheader>
          <v-subheader>我的业务类型</v-subheader>
          <v-list-item>
            <v-row>
                <template  v-if="!updateShow">
                    <template v-for="(item,k) in typeArray">
                        <v-chip
                        :key="k"
                        v-if="item.show"
                        style="margin:4px;"
                        color="orange"
                        label
                        outlined
                        >
                        {{item.name}}
                        </v-chip>
                    </template>
                </template>

                <template  v-if="updateShow">
                    <template v-for="(item,k) in typeArray">
                        <v-chip
                        :key="k"
                        v-if="item.show"
                        close
                        style="margin:4px;"
                        color="orange"
                        label
                        outlined
                        @click:close="item.show = !item.show"
                        >
                        {{item.name}}
                        </v-chip>
                    </template>
                </template>

            </v-row>
          </v-list-item>
        </v-list>

        <v-divider></v-divider>

        <v-list three-line subheader>
          <v-subheader>其它业务类型</v-subheader>
          <v-list-item>
            <v-row>
                <template  v-if="!updateShow">
                    <template v-for="(item,k) in typeArray">
                        <v-chip
                        :key="k"
                        v-if="!item.show"
                        style="margin:4px;"
                        color="primary"
                        label
                        outlined
                        >
                        {{item.name}}
                        </v-chip>
                    </template>
                </template>

                <template  v-if="updateShow">
                    <template v-for="(item,k) in typeArray">
                        <v-chip
                        :key="k"
                        v-if="!item.show"
                        close
                        close-icon="mdi-check-circle"
                        style="margin:4px;"
                        color="primary"
                        label
                        outlined
                        @click:close="item.show = !item.show"
                        >
                        {{item.name}}
                        </v-chip>
                    </template>
                </template>

            </v-row>
          </v-list-item>
        </v-list>

        <v-snackbar v-model="snackbar" top :timeout="3000" color="cyan darken-2">
            我的业务类型只能是8个~
        <v-btn color="white" text @click="snackbar = false">
            确定
        </v-btn>
        </v-snackbar>

      </v-card>
    </v-dialog>
    </v-container>
</template>
<script>
import YeWu from './yewu'
export default {
    components:{
      YeWu
    },
    data(){
        return{
            overlay:true,
            roleArrray:[
                {
                    role: 1,
                    name: '买方'
                },
                {
                    role: 2,
                    name: '中介'
                }
            ],
            typeArray:[
                {
                    name:'现房买卖并抵押',
                    show: true,
                },
                {
                    name:'现房买卖',
                    show: true,
                },
                {
                    name:'现房变更房屋',
                    show: true,
                },
                {
                    name:'现房抵押',
                    show: true,
                },
                {
                    name:'现房抵押注销',
                    show: true,
                },
                {
                    name:'现房交易',
                    show: true,
                },
                {
                    name:'存量房抵押',
                    show: true,
                },
                {
                    name:'存量房交易',
                    show: true,
					to:'/my-houses'
                },
                {
                    name:'存量房变更',
                    show: false,
                },
                {
                    name:'存量房抵押注销',
                    show: false,
                },
                {
                    name:'现房资金监管',
                    show: false,
                },
                {
                    name:'存量房资金监管',
                    show: false,
                },
                {
                    name:'aaa',
                    show: false,
                },
                {
                    name:'bbb',
                    show: false,
                }
            ],
            cardColors:[
                '#ecb620','#20c3ec','#4520ec','#d42aeb','#eb2a9b','#eb2a34','#f06e23','#36dd14'
            ],
            iconNames:[
                'mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse',  'mdi-water-well', 'mdi-wardrobe-outline'
            ],
            typeArrayCopy:[],
            initeTypeArray:[],
            updateShow: false,
            dialog: false,
            snackbar: false,
            showOkBt:false,
            
        }
    },
    created(){
        this.inite();
    },
    methods:{
        inite(){
            this.initeTypeArray = [];
            let num = 0;
            for(let i = 0; this.typeArray.length > i; i++){
                if(this.typeArray[i].show == true){
                    this.initeTypeArray.push(this.typeArray[i]);
                    num ++
                }
                if(num == 8){
                    break;
                }
            }
        },
        closeDialog(){
            this.typeArray = [];
            
            this.typeArray = JSON.parse(JSON.stringify(this.typeArrayCopy));
            this.inite();
            this.dialog = false;
        },
        openDialog(){
            this.typeArrayCopy = JSON.parse(JSON.stringify(this.typeArray));
            this.dialog = true;
        },
        updateOk(){
            
            let num = 0;
            for(let i = 0; this.typeArray.length > i; i++){
                if(this.typeArray[i].show == true){
                    num ++
                }
                if(num > 8){
                    this.snackbar = true;
                    return;
                }
            }
            if(num < 8){
                this.snackbar = true;
                return;
            }
            this.typeArrayCopy = JSON.parse(JSON.stringify(this.typeArray));
            this.updateShow = false;
            this.showOkBt = false;
        },
		csFn(){
			this.$router.push('entry')
		}
    }
}
</script>
<style scoped>
    .headerImg{
        background-image: url(../../assets/home_header_bg.jpg);
        background-repeat:no-repeat;/*   背景略平铺1_1 */
        background-size:100% 100%;/*   背景略平铺1_2 */
        -moz-background-size:100% 100%;/*   背景略平铺1_3 */
    }
    .aaaa{
        color: #36dd14;
    }
</style>