<template>
    <div class='content'>
      <div class='title'>在线预约</div>

      <div class='item-title'><div class='fixed-box'></div>登记信息</div>
      <div class='form-item'>
                 <div class='input-item'>
                     <span>办理地点:</span>
                     <v-select    :items="itemsFirst"  item-text="text" item-value="value"  v-model='select'></v-select>
                 </div>
                 <div class='input-item'>
                     <span>登记类型:</span>
                     <v-select    :items="itemsSecond"  item-text="text" item-value="value"  v-model='select'></v-select>
                 </div>
      </div>

      <div class='item-title'><div class='fixed-box'></div>登记信息</div>
      <div class='form-item'>
              <div class='input-item'>
                  <span>预约日期:</span>
                  <bit-date 
                  auto-grow 
                  date 
                  placeholder="请选择日期" 
                   ></bit-date>
              </div>
              <div class='input-item'>
                  <span>可预约时间:</span>
                  <v-select   :items="items"  item-text="text" item-value="value"  v-model='select'></v-select>
              </div>
              <div class='input-item-two'>
                  <span class='spana'>该时段内还可预约:<span>--</span>人</span>
              </div>
      </div>

      <div class='item-title'><div class='fixed-box'></div>预约人信息</div>
      <div class='form-item'>
              <div class='input-item'>
                  <label for="texttt">姓名:</label>
                  <input type='text' id='texttt' v-model='uploadUnit'  />
              </div>
              <div class='input-item'>
                <label for="texttt">身份证:</label>
                  <input type='text' id='texttt' v-model='uploadUnit'  />
              </div>
              <div class='input-item' style="width:380px">
                <label for="texttt">手机号:</label>
                  <input type='text' id='texttt' v-model='uploadUnit'  />
              </div>
      </div>

      <!-- 下方确认框 -->
      <div class='submit-box'>
        <div class='checked-box'>
          <div class='check'  @click='Tabchecked' :class="{'ischecked':checked}"><v-icon v-if='checked' style="color: #fff;font-size:14px">mdi-check</v-icon></div>
          <div class='check-text'>我已阅读<span>《携带材料指南》</span></div>
        </div>
        <div class='bottom-box'>
          <button class='button-s' >确认预约</button>
        </div>
      </div>
    </div>
    
</template>

<script>
export default {
    name:'yuyue',
    data(){
      return{
        itemsFirst:[{text:"盐城市房产大厦办证大厅",value:1},{text:"盐城市政务中心",value:2}],
        itemsSecond:[{text:"二手房转移登记业务",value:1},{text:"其他登记(非二手房)业务",value:2}],

        checked:false,
      }
    },
    methods:{
      Tabchecked(){
        this.checked = !this.checked
      }
    }
}
</script>

<style lang="scss" scoped>
  .content{
    width: 1200px;
    height: 720px;
    margin-left: auto;
    margin-right: auto;
    background: #fff;
    margin-top: 10px;
    padding-left: 10px;
    padding-right: 10px;
    box-sizing: border-box;
    .title{
      width: 100%;
       text-align: center;
       color: #333;
       height: 60px;
       line-height: 60px;
       font-size: 26px;
    }
    .item-title{
      height: 16px;
      width: 100%;
      line-height: 16px;
      text-align: left;
      padding-left: 13px;
      box-sizing: border-box;
      color: #333;
      font-size: 16px;
      position: relative;
      margin-bottom: 10px;
      .fixed-box{
        position: absolute;
        height: 16px;
        width: 3px;
        left: 0px;
        top: 0px;
        background: #1d87d1;
      }
    }
  }


  .form-item{
        background-color: #fff;
        border-bottom: 1px dashed #d0d5da;
        display: flex;
        align-items: center;
        height: 60px;
        width: 100%;
        margin-bottom: 20px;
    .input-item-two{
       float: left;
        width: 300px;
        height: 100%;
        display: flex;
        align-items: center;
        overflow: hidden;
        .spana{
            width: 300px;
            padding: 0 6px;
            height: 34px;
            line-height: 34px;
            font-size: 14px;
            color: #333;
            text-align: left;
            float: left;
            white-space: nowrap;
            overflow: hidden;
            padding-left: 40px;
          span{
            color: red;
            margin-left: 5px;
            margin-right: 5px;
          }
        }
    }
    .input-item{
        float: left;
        width: 400px;
        height: 100%;
        display: flex;
        align-items: center;
        
        overflow: hidden;
        label,span{
            width: 93px;
            padding: 0 6px;
            height: 34px;
            line-height: 34px;
            font-size: 14px;
            color: #333;
            text-align: right;
            float: left;
            white-space: nowrap;
            overflow: hidden;
        }
        input{
            width: 240px;
            height: 34px;
            border-radius: 2px;
            border: 1px solid #d0d5da;
            float: left;
            padding: 10px;
            box-sizing: border-box;
            position: relative;
           outline: none;
        }
      }
    }

.submit-box{
  height: 140px;
  width: 100%;
  box-sizing: border-box;
  border-bottom: 1px dashed #d0d5da;
  
  padding-bottom:20px ;
  .checked-box{
    height: 20px;
    width: 100%;
    padding-left: 60px;
    box-sizing: border-box;
    .check{
      width: 20px;
      height: 20px;
      box-sizing: border-box;
      border: 1px solid #d0d5da ;
      margin-right: 10px;
      float: left;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      
    }
    .ischecked{
      background: #1d87d1;
    }
    .check-text{
      height: 20px;
      line-height: 20px;
      font-size: 16px;
      
      span{
        color:#1E9FFF;
        cursor: pointer;
        font-size: 16px;
         cursor: pointer;
      }
    }
  }
  .bottom-box{
    height: 100px;
    display: flex;
    width: 100%;
    justify-content: center;
    align-items: flex-end;
    .button-s{
      padding: 0 25px;
      height: 45px;
      line-height: 45px;
      text-align: center;
      background: #1d87d1;
      border-radius: 2px;
      color: #fff;
      font-size: 14px;
    }
  }
}


//以下为选择框兼容样式
::v-deep .v-input{
    height: 34px;
     width: 240px !important;
     padding: 0px;
     margin: 0px;
  
}
::v-deep .v-text-field.v-text-field--solo:not(.v-text-field--solo-flat) > .v-input__control > .v-input__slot{
    box-shadow: none;
}
::v-deep .v-text-field.v-text-field--solo .v-input__control{
   min-height: 34px;
    width: 240px;
}
::v-deep  .v-input__control{
        height: 34px !important;
         width: 240px !important;
    }
::v-deep .v-input__slot{
    height: 34px !important;
     width: 240px;
     border-radius: 0px;
}
::v-deep .v-input__slot{
    border: 1px solid #e2e2e2;
}
::v-deep .v-messages theme--light{
    display: none;
}
::v-deep .v-input__append-inner{
    margin-top: 5px !important;
   
}
::v-deep .theme--light.v-text-field > .v-input__control > .v-input__slot:before{
  display: none;
}
::v-deep .v-select__selection{
  padding-left: 5px;
}
</style>