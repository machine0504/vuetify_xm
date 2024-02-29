<template>
  <v-container fluid>
    <v-card class="mx-auto" style="padding: 16px">
      <v-row dense>
        <v-col v-for="(item, i) in items" :key="i" cols="6">
          <v-card :color="item.color" dark @click="goUrl(item.type)">
            <div class="d-flex flex-no-wrap justify-space-between">
              <div>
                <v-card-title
                  class="text-h5"
                  v-text="item.title"
                ></v-card-title>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      items: [
        {
          color: 'primary',
          title: '发起单位限制',
          type:'单位',
          // fn: () => {
          //   this.$bit.router.push('/fz/dw_limit')
          // },
        },
        {
          color: '#42A5F5',
          title: '发起个人限制',
          type:'个人',
          // fn: () => {
          //   this.$bit.router.push('/fz/gr_limit')
          // },
        }
      ],
    }
  },
  methods:{
    goUrl(type){
      if(type=='单位'){
        this.$bit.router.push(`/fz/dw_limit?ywxh=${this.$route.query.ywxh}`)
      }else{
        this.$bit.router.push(`/fz/gr_limit?ywxh=${this.$route.query.ywxh}`)
      }
    }
  }
}
</script>
