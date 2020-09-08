<template>
    <v-container>
        <v-card v-for="(item,index) in videoList"
                :key="index"
                class="mx-5 my-5">
            <video-player :src="item.video"
                          :poster="item.poster"
                          v-model="videoStatus[index]"
                          @input="playStatusChange($event,index)" />
            <v-card-title class="primary--text">{{ item.title }}</v-card-title>
            <v-card-subtitle>{{ item.subTitle }}</v-card-subtitle>
            <v-card-text class="text--primary">
                <div v-for="(text,i) in item.text"
                     :key="'t-'+i"
                     v-html="text">
                </div>
            </v-card-text>
        </v-card>
    </v-container>
</template>
<script>
import VideoPlayer from "./VideoPlayer.vue";

export default {
    name: "wd-helper",
    components: {
        VideoPlayer
    },
    data() {
        const baseUrl = window.location.href.split('#')[0]
        return {
            currentPlayIndex: '',
            videoStatus: {},
            videoList: [
                {
                    title: '插入输入框',
                    subTitle: '2020-09-07',
                    text: [
                        '1、点击插入位置,出现光标。',
                        '2、点击工具栏 <sapn class="v-icon mdi mdi-form-textbox primary--text" ></sapn> 【输入框】按钮，在光标处插入输入框。',
                        '3、点击新插入的输入框配置输入类型。',
                    ],
                    poster: `${baseUrl}/help/wd/insert-input.jpg`,
                    video: `${baseUrl}/help/wd/insert-input.mp4`
                },
                {
                    title: '删除输入框',
                    subTitle: '2020-09-07',
                    text: [
                        '1、点击要删除的输入框，在弹窗内点击【删除】按钮。',
                        '2、点击输入框后方位置，出现光标后，使用键盘删除键直接删除。',
                    ],
                    poster: `${baseUrl}/help/wd/delete-input.jpg`,
                    video: `${baseUrl}/help/wd/delete-input.mp4`
                },
                {
                    title: '插入分页符',
                    subTitle: '2020-09-07',
                    text: [
                        '1、点击插入位置,出现光标。',
                        '2、点击工具栏 <sapn class="v-icon mdi mdi-format-page-break primary--text" ></sapn> 【分页符】按钮，在光标处插入分页符。',
                    ],
                    poster: `${baseUrl}/help/wd/insert-page-break.jpg`,
                    video: `${baseUrl}/help/wd/insert-page-break.mp4`
                },
                {
                    title: '删除分页符',
                    subTitle: '2020-09-07',
                    text: [
                        '1、点击要删除的分页符，在弹窗内点击【确定】按钮。',
                    ],
                    poster: `${baseUrl}/help/wd/delete-page-break.jpg`,
                    video: `${baseUrl}/help/wd/delete-page-break.mp4`
                },
                {
                    title: '表格的使用',
                    subTitle: '2020-09-07',
                    text: [
                        '1、点击插入位置,出现光标。',
                        '2、点击工具栏 <sapn class="v-icon mdi mdi-table primary--text" ></sapn> 【表格】按钮，弹出配置窗口。',
                        '3、调整【行数】【列数】后，点击【确定】，在光标处插入表格。',
                        '4、如果需要合并单元格，删除多余单元格即可。',
                    ],
                    poster: `${baseUrl}/help/wd/table.jpg`,
                    video: `${baseUrl}/help/wd/table.mp4`
                },
            ]
        };
    },
    methods: {
        playStatusChange(isPlay, index) {
            if (isPlay && this.currentPlayIndex && this.currentPlayIndex !== (index + '')) {
                this.videoStatus[this.currentPlayIndex] = false
                this.videoStatus[index + ''] = true
            }
            this.currentPlayIndex = index + ''
        },
    }
}

</script>
