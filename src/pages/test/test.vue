<template>
  <v-row justify="center">
    <v-btn
      color="primary"
      dark
      @click.stop="dialog = true"
    >
      Open Dialog
    </v-btn>

    <v-dialog
      v-model="dialog"
      max-width="290"
    >
      <v-card>
        <v-card-title class="headline">请复制链接使用浏览器打开下载</v-card-title>

        <v-card-text>
          {{url}}
		  <input type="text" value="form_tone" id="form_tone">
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn
            color="green darken-1"
            text
			class="tag-read"
            data-clipboard-text="我是可以复制的内容，请点击复制" 
			@click="copy"
          >
            复制
          </v-btn>

          <v-btn
            color="green darken-1"
            text
            @click="dialog = false"
          >
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>
</template>

<script>
import Clipboard from 'clipboard';
  export default {
    data () {
      return {
		dialog: false,
		url:'http://yth.bit-service.com:30999/ii-ui/agreement/export/download?id=1',
      }
	},
	methods: {
		// copy(){
		// 	var oInput = document.createElement("input");
		// 	oInput.value = "aaaacccc";
		// 	document.body.appendChild(oInput);
		// 	oInput.select(); // 选择对象
		// 	document.execCommand("Copy"); // 执行浏览器复制命令
		// 	oInput.className = "oInput";
		// 	oInput.style.display = "none";
		// 	this.$message.success("链接复制成功!");
		// },
		copy() {
			var copycode = document.getElementById("form_tone");
			console.log(copycode.value);
			copycode.value = "aaaacccsdf"
            copycode.select(); // 选择对象
            document.execCommand("Copy"); // 执行浏览器复制命令
		}
	}
  }
</script>