<template>
    <div class='content'>
        <div class="stepper">
            <div v-for="(item,index) in itemList"  :class="{'stepperIndexClass':stepperIndex >= index,'stepperbefore':index!=0,'stepperafter':index!=itemList.length-1}" :key="item.value" class="stepper-item">
              {{item.text}}
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name:'stepper',
    props: {
        itemList:{
            type: Array,
            default: () => {
                return [];
            }
        },
        stepperIndex:{
            type:Number,
            default: () => {
                return 0;
            }
        }
    },
    data(){
        return{
          
        }
        
    },
    mounted(){
      
    },
    methods:{
 
    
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

</style>