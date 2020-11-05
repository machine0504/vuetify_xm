<template>
  <div>
      <v-btn color="primary"
              class="ml-2"
              @click="faceShow = true">人脸对比
      </v-btn>
      <face v-if="faceShow" :faceSuccess="faceSuccess"></face>
  </div>
</template>

<script>
import face from '@/pages/tlxx/components/face.vue';
  export default {
    components: { face },
    data () {
      return {
        faceSuccess:'no',
        faceShow:false,
      }
    },
    watch: {
      faceSuccess(val){
        console.log("faceSuccess==");
        console.log(val);
      },
    },
    created(){

    },
    methods: {

    },
  }
</script>