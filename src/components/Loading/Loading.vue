<template>
    <div>
		<div @touchmove.prevent class="bit-mask" v-if='!istongling'>
			<v-overlay :value="active" class="bit-loading" style="z-index: 9999;" fixed><v-progress-circular indeterminate size="50"></v-progress-circular></v-overlay>
		</div>
		<div v-else class='backgorund-tou'>
            <div class='progress-show' v-if='active'>
			
				 <v-progress-circular
					:rotate="-90"
					:size="70"
					:width="7"
					:value="percent"
					color="red"
					>
					{{ percent }}
				</v-progress-circular>
		
			</div>
		</div>
	</div>
</template>

<script>
export default {
	name: 'Loading',
	props: {
		active: Boolean
	},
	watch:{
       active:function(){
           if(this.active){
			   this.percent = 0;
               this.progresslength()
           
           }else{
               // let pie = document.querySelector('.progresstwo')
               // pie.style.strokeDasharray = 0 +'px'
           }
        }, 
    },
	data(){
		return{
			istongling: window.baseConfig.versionType.indexOf('铜陵')!=-1,
			 percent:0,
			 jiange:2000,
		}
	},
	methods:{
        progresslength(){
			try{
				if(timeout){
					clearInterval(timeout)
				}
			}catch{}
          
            this.percent = 0
            let timeout =  setInterval(()=>{
                if( this.percent<98){
					if(this.percent<50){
                        this.percent =  this.percent + 25
					}
					if(this.percent<80&&this.percent>=50){
						let ceshi =Math.round(Math.random())
						this.percent =  (this.percent*10 + ceshi*10)/10
					
					}
					if(this.percent<98&&this.percent>=80){
						let ceshitwo =Math.round(Math.random())
						this.percent =  (this.percent*10 + ceshitwo*10)/10
					}
                }else{
                   clearInterval(timeout)
                }
            },2000)
        },
    }
};
</script>

<style lang="scss" scoped>
	.bit-mask{
		position: relative;
	}
	.progress-show{
    position: absolute;
	top:-60px;
	left: 0px;
	display: flex;
	justify-content: center;
	align-items: center;
	height:calc(100% + 60px) ;
	width: 100%;
	background-color: rgb(33, 33, 33,0.1) ;
	 z-index:9999;
    
}
.backgorund-tou{
	width: 100%;
	height:calc(100% + 60px) ;
    
}
::v-deep .red--text{
	caret-color:#f44336!important;
	color:#f44336!important;
}
::v-deep .v-progress-circular__info{
	color:#fff;
}
:v-deep .v-progress-circular__overlay {
   
    transition: all 0.1s ease-in-out !important;
}
</style>
