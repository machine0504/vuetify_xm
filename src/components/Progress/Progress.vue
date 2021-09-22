<template>
    <div class='progress-show' v-if="active" @click="active=false">
        <div class='progress-position' style=" z-index: 9999;">
            <div class='progress-position-box'>
                <svg width="120px" height="120px" class="svg">
                    <circle r="45"  cy="60" cx="60" stroke-width="7.6" stroke="#EAEFF4" stroke-linejoin="round" stroke-linecap="round" fill="none"/>
                    <circle id='progresstwo3' class="progresstwo" r="45" cy="60" cx="60" stroke-width="8" stroke="#1593FF" stroke-linejoin="round" stroke-linecap="round" fill="none" stroke-dashoffset="0px"   />
                </svg>
                
            </div>
            <div class='progress-position-box'>
                <div >{{percent}}%</div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name:'Progress',
    props:{
       active:{
           type:Boolean,
           default(){
               return false
           }
       }
    },
    data(){
        return {
            percent:0,
        }
    },
    watch:{
       active:function(){
           if(this.active){
               setTimeout(()=>{
               let pie = document.getElementById('progresstwo3')
               var pathLen = 90 * Math.PI;//圆的周长
               this.percent = 0;//占百分比
               pie.style.strokeDasharray = pathLen *  this.percent / 100 + " " + pathLen;
               this.progresslength()
               },10)
           }else{
                let pie = document.querySelector('.progresstwo')
                 pie.style.strokeDasharray = 0 +'px'
           }
       }, 
    },
    methods:{
        progresslength(){
            if(timeout){
                 clearInterval(timeout)
            }
            this.percent = 0
            let timeout =  setInterval(()=>{
                if( this.percent<99){
                    this.percent =  this.percent + 1
                    let pie = document.getElementById('progresstwo3')
                    var pathLen = 90 * Math.PI;//圆的周长
                    pie.style.strokeDasharray = pathLen *  this.percent / 100 + " " + pathLen;
                }else{
                   clearInterval(timeout)
                }
            },50)
        },
    }
}
</script>

<style lang="scss" scoped>
.progress-show{
    position: relative;
    .progress-position{
        
        align-items: center;
        border-radius: inherit;
        display: flex;
        justify-content: center;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        pointer-events: auto;
        transition: 0.3s cubic-bezier(0.25, 0.8, 0.5, 1), z-index 1ms;
        background-color: rgb(33, 33, 33,0.43) ;
        .progress-position-box{
            border-radius: inherit;
            bottom: 0;
            height: 100%;
            left: 0;
            position: absolute;
            right: 0;
            top: 0;
            transition: inherit;
            width: 100%;
            will-change: opacity;
            display: flex;
            justify-content: center;
            align-items: center;
           
        }
    }
}
   
svg{
    transform: rotate(-90deg);
}
 
</style>