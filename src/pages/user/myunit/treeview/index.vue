<template>
  <v-container>
    <v-card elevation="12">
      <v-treeview selectable selected-color="red" :items="items"></v-treeview>
    </v-card>
  </v-container>
</template>

<script>
export default {
  data: () => ({
    items: [
      // {
      //   id: 1,
      //   name: 'Applications :',
      //   children: [
      //     { id: 2, name: 'Calendar : app' },
      //     { id: 3, name: 'Chrome : app' },
      //     { id: 4, name: 'Webstorm : app' },
      //   ],
      // },
      // {
      //   id: 5,
      //   name: 'Documents :',
      //   children: [
      //     {
      //       id: 6,
      //       name: 'vuetify :',
      //       children: [
      //         {
      //           id: 7,
      //           name: 'src :',
      //           children: [
      //             { id: 8, name: 'index : ts' },
      //             { id: 9, name: 'bootstrap : ts' },
      //           ],
      //         },
      //       ],
      //     },
      //     {
      //       id: 10,
      //       name: 'material2 :',
      //       children: [
      //         {
      //           id: 11,
      //           name: 'src :',
      //           children: [
      //             { id: 12, name: 'v-btn : ts' },
      //             { id: 13, name: 'v-card : ts' },
      //             { id: 14, name: 'v-window : ts' },
      //           ],
      //         },
      //       ],
      //     },
      //   ],
      // },
      // {
      //   id: 15,
      //   name: 'Downloads :',
      //   children: [
      //     { id: 16, name: 'October : pdf' },
      //     { id: 17, name: 'November : pdf' },
      //     { id: 18, name: 'Tutorial : html' },
      //   ],
      // },
      // {
      //   id: 19,
      //   name: 'Videos :',
      //   children: [
      //     {
      //       id: 20,
      //       name: 'Tutorials :',
      //       children: [
      //         { id: 21, name: 'Basic layouts : mp4' },
      //         { id: 22, name: 'Advanced techniques : mp4' },
      //         { id: 23, name: 'All about app : dir' },
      //       ],
      //     },
      //     { id: 24, name: 'Intro : mov' },
      //     { id: 25, name: 'Conference introduction : avi' },
      //   ],
      // },
    ]
  }),
  async created() {
    await this.$http
      .get("/restGridController/getAllGridData?_code=202007030001")
      .then(res => {
        console.log(res)
        this.items = res;
        // for (let i in this.items) {
        //   for (let j in this.items[i]) {
        //     if (j === "sjywmc") {
        //       this.items[i]["name"] = this.items[i][j];
        //       delete this.items[i]["sjywmc"];
        //     }
        //     if (j === "ywdyxh") {
        //       this.items[i]["id"] = this.items[i][j];
        //       delete this.items[i]["ywdyxh"];
        //     }
        //     // this.$http.get(`/restGridController/getAllGridData?_code=202007030002&ywxh=${this.items[i].id}`).then(res=>{
        //     //   console.log(res)
        //     // })
        //   }
        // }
      });
    // await this.$http
    //   .get("/restGridController/getAllGridData?_code=202007030002&ywxh=6518")
    //   .then(res => {
    //     console.log(res);
    //   });
  }
};
</script>