<template>
    <div class='content'>
        <div v-if="Ispc == 'PC'" class="stepper">
            <div v-for="(item,index) in itemList"  :class="{'stepperIndexClass':stepperIndex >= index,'stepperbefore':index!=0,'stepperafter':index!=itemList.length-1}" :key="item.value" class="stepper-item">
              {{index+1}}{{item.text}}
            </div>
        </div>
        <div class="stepper-mobile-scroll" v-else>
            <div class="stepper-mobile" :class="{'stepper-mobile-width':itemList.length>4}" >
                <div  class='step-node' v-for="(item,index) in itemList" >
                    <div  class='step-node-status' :class="{'noColor':stepperIndex<index}">
                        <span v-show="(index+1) % 2 !== 0">{{index+1}}{{item.text}}</span>
                    </div>
                    <div class='step-node-node'>
                        <div class='step-node-node-ball' :class="{'noball':stepperIndex<index}"></div>
                        <div class='step-node-node-line' :class="{'nolIne':index == itemList.length-1}"></div>
                    </div>
                    <div v-show="(index+1) % 2 == 0" class='step-node-people' :class="{'noColor':stepperIndex<index}" >{{index+1}}{{item.text}}</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name:'stepper',
    props: {
        stepperIndex:{
            type:Number,
            default: () => {
                return 0;
            }
        },
        ywdy:{
            type:Object,
            default:()=>{
                return {}
            }
        },
        ywxlxh:{
            type:Number|String,
            default:()=>{
                return '0'
            }
        },
        tlqzzt:{
            type:String,
            default:()=>{
                return '否'
            }
        }
    },
    mounted(){
       this.init()
    },
    data(){
        return{
            itemList:[],
            Ispc:this.$bit.deviceType
        }
        
    },
    watch:{
        'tlqzzt'(nVal, oVal) {
            this.init()
        },
    },
  
    methods:{
        init(){
            
            if(this.ywdy.hddy.sjywmc == '存量房转移（买卖）'||this.ywdy.hddy.sjywmc == '居住权登记'){
                if(this.ywxlxh&&this.ywxlxh=='92276'){
                    this.itemList = [
                        {text:'不动产申请',value:0},
                        {text:'转入方信息采集',value:1},
                        {text:'电子签署',value:2},
                        {text:'提交',value:3},
                        {text:'收到短信缴纳税费',value:4},
                    ]
                }else{
                    if(this.ywdy.hddy.sjywmc == '居住权登记'){
                        this.itemList = [
                            {text:'不动产申请',value:0},
                            {text:'转出方信息采集',value:1},
                            {text:'转入方信息采集',value:2},
                            {text:'提交',value:3},
                        ]
                    }else{
                        this.itemList = [
                            {text:'不动产申请',value:0},
                            {text:'转出方信息采集',value:1},
                            {text:'转入方信息采集',value:2},
                            {text:'提交',value:3},
                            {text:'收到短信缴纳税费',value:4},
                        ]
                    }
                }

            }
            if(this.ywdy.hddy.sjywmc == '存量房抵押'||this.ywdy.hddy.sjywmc == '存量房最高额抵押'||this.ywdy.hddy.sjywmc == '存量房抵押变更'){
                this.itemList = [
                    {text:'不动产申请',value:0},
                    {text:'抵押人信息采集',value:1},
                    {text:'抵押权人信息采集',value:2},
                    {text:'抵押人信息核验',value:3},
                    {text:'提交',value:4},
                ]
            }
            if(this.ywdy.hddy.sjywmc == '预购商品房预告登记注销'){
                this.itemList = [
                    {text:'不动产申请',value:0},
                    {text:'买方信息采集',value:1},
                    {text:'提交',value:2},
                ]
            }
            if(this.tlqzzt == '是'){
                if(this.ywdy.hddy.sjywmc == '存量房转移（买卖）'||this.ywdy.hddy.sjywmc == '居住权登记'){
                    if(this.ywxlxh&&this.ywxlxh=='92276'){
                        this.itemList = [
                            {text:'不动产申请',value:0},
                            {text:'转入方信息采集',value:1},
                            {text:'电子签署',value:2},
                            {text:'提交',value:3},
                            {text:'收到短信缴纳税费',value:4},
                        ]
                    }else{
                        if(this.ywdy.hddy.sjywmc == '居住权登记'){
                            this.itemList = [
                                {text:'不动产申请',value:0},
                                {text:'转出方信息采集',value:1},
                                {text:'转入方信息采集',value:2},
                                {text:'电子签署',value:3},
                                {text:'提交',value:4},
                            ]
                        }else{
                            this.itemList = [
                                {text:'不动产申请',value:0},
                                {text:'转出方信息采集',value:1},
                                {text:'转入方信息采集',value:2},
                                {text:'电子签署',value:3},
                                {text:'提交',value:4},
                                {text:'收到短信缴纳税费',value:5},
                            ]
                        }
                    }
                }
                if(this.ywdy.hddy.sjywmc == '存量房抵押'||this.ywdy.hddy.sjywmc == '存量房最高额抵押'||this.ywdy.hddy.sjywmc == '存量房抵押变更'){
                    this.itemList = [
                        {text:'不动产申请',value:0},
                        {text:'抵押人信息采集',value:1},
                        {text:'抵押权人信息采集',value:2},
                        {text:'抵押人信息核验',value:3},
                        {text:'电子签署',value:4},
                        {text:'提交',value:5},
                    ]
                }
                if(this.ywdy.hddy.sjywmc == '预购商品房预告登记注销'){
                    this.itemList = [
                        {text:'不动产申请',value:0},
                        {text:'买方信息采集',value:1},
                        {text:'电子签署',value:2},
                        {text:'提交',value:3},
                    ]
                }
            }
        },
    
    }
}
</script>

<style lang="scss" scoped>
.content{
    width: 100%;
    height: 100%;
    background: #fff;
    height: 40px;
    line-height: 40px;
    .stepper{
        display: flex;
        min-width: 1000px;
        
  
    }
}

.stepper-item{
    flex-grow: 1;
    padding-left: 40px;
    background-color: #d0d5da;
    color: #8d8584;
    margin-right: 0px;
    position: relative;
}
.stepperafter::after {
    content: '';
    position: absolute;
    top: 0;
    right: -20px;
    width: 0;
    height: 0;
    border-top: 20px solid transparent;
    border-left: 20px solid #d0d5da;
    border-bottom: 20px solid transparent;
    z-index: 1000;
    
 
}
.stepperbefore::before {
    content: '';
    position: absolute;
    top: -4px;
    left: 0px;
    width: 0;
    height: 0;
    border-top: 24px solid transparent;
    border-left: 24px solid #fff;
    border-bottom: 24px solid transparent;
}

.stepperIndexClass{
    background-color: #1d87d1 !important;
    color: rgb(255, 255, 255) !important;
}
.stepperIndexClass::after{
    content: '';
    position: absolute;
    top: 0;
    right: -20px;
    width: 0;
    height: 0;
    border-top: 20px solid transparent;
    border-left: 20px solid #1d87d1;
    border-bottom: 20px solid transparent;
    z-index: 1000;
}

//手机端步骤条样式
.stepper-mobile-scroll{
    width: 100%;
    box-sizing: border-box;
    overflow: hidden;
    overflow-x: scroll;
    height: 50px;
}
.stepper-mobile{
    display: flex;
}
.step-node {
        width: 80px;
        height: auto;
        box-sizing: border-box;
        flex-grow: 1;
        .step-node-status {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 15px;
            font-size: 10px;
        }
        
        .step-node-node {
            width: 100%;
            height: 15px;
            position: relative;
            display: flex;
            justify-content: center;
            align-items: center;
            position: relative;
            .step-node-node-ball {
                width: 15px;
                height: 15px;
                background: rgba(24, 182, 129, 1);
                border-radius: 50%;
                z-index: 99;
            }
            
            .step-node-node-line {
                position: absolute;
                width: 100%;
                height: 2px;
                background: rgba(220, 220, 220, 1);
                left: 50%;
            }
        }
        
        .step-node-people, .step-node-time {
            width: 100%;
            height: 15px;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 10px;
        }
        .step-node-time {
            color: #BFBFBF;
        }
    }

.nolIne{
    width: 0px !important;
}
.noColor{
    color: #8d8584;
}
.noball{
    background: #8d8584 !important;;
}
.stepper-mobile-width{
    width: calc(100% + 200px);
}
</style>