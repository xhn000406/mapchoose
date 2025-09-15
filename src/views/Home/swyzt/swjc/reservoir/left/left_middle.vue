<!--
 * @Author: your name
 * @Date: 2021-11-20 00:11:16
 * @LastEditTime: 2021-11-20 00:14:01
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \jf-nlitc\src\views\Home\swyzt\swjc\sk\index.vue
-->
<template>
    <!-- 水库 -->
    <div class="middle">
        <div class="raining">
            <p>工情</p>
        </div>
        <div class="level">
            <div class="level-content" v-for="(item, index) in List" :key="index">
                <div class="level-top">
                    <span>{{item.number}}</span>
                    <span>{{item.danwei}}</span>
                </div>
                <div class="shuiwei">{{item.shuiwei}}</div>
            </div>
        </div>
        <div class="tubiao">
            <div id="detailchart" style="width:450px;height:180px; margin-left: 0px"></div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts'
export default {
    data() {
        return {
            List: [
                {
                    number: '280',
                    danwei: 'm³',
                    shuiwei: '集水面积',
                },
                {
                    number: '320',
                    danwei: 'm³',
                    shuiwei: '总库容',
                },
                {
                    number: '309',
                    danwei: 'm³',
                    shuiwei: '正常库容',
                },
                {
                    number: '300',
                    danwei: 'm³',
                    shuiwei: '当前库容',
                },
            ],
            option: {
                title: {
                    text: '',
                },
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow',
                    },
                },
                legend: {
                    itemHeight: 10,
                    itemWidth: 10,
                    icon: 'circle', // 修改形状
                    itemGap: 15, // 修改间距
                    top: 20,
                    textStyle: {
                        //图例文字的样式
                        color: 'rgba(255,255,255,0.8)',
                        fontSize: 12,
                    },
                    data: ['设计洪水位', '校核水位','正常蓄水位','防汛水位','死水位'],
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '10%',

                    containLabel: true,
                },
                xAxis: {
                    type: 'category',
                    axisLabel: {
                        textStyle: {
                            color: 'rgba(255,255,255,0.8)',
                        },
                    },
                    axisTick: {
                        //x轴刻度线
                        show: false,
                    },
                    data: ['6点', '7点', '8点', '9点', '10点', '11点', '12点', '13点'],
                },
                yAxis: {
                    type: 'value',
                    max: 400,
                    min: 0,
                    splitNumber: 5,

                    axisLabel: {
                        textStyle: {
                            color: 'rgba(255,255,255,0.8)',
                        },
                    },

                    splitLine: {
                        show: true,
                        lineStyle: {
                            type: 'dashed',
                            color: 'rgba(255,255,255,0.1)',
                            // color:rgba(255,255,255,.5)
                        },
                    },
                },
                series: [
                    {
                        name: '设计洪水位',
                  smooth: true,
                        type: 'line',symbol:'none', //这句就是去掉点的
                        data: [248, 258, 300, 210, 310,200,100,150],
                    },
                    {
                        name: '校核水位',
                        type: 'line',
                  smooth: true,symbol:'none', //这句就是去掉点的
                        data: [110, 110, 150, 50, 200,300,40,61],
                    },
                    {
                        name: '正常蓄水位',
                  smooth: true,
                        type: 'line',symbol:'none', //这句就是去掉点的
                        data: [60, 180, 50, 210, 100,310,150,250],
                    },
                    {
                        name: '防汛水位',
                  smooth: true,
                        type: 'line',symbol:'none', //这句就是去掉点的
                        data: [20, 210, 100, 140, 300,310,120,210],
                    },
                    {
                        name: '死水位',
                  smooth: true,symbol:'none', //这句就是去掉点的
                        type: 'line',
                        data: [120, 180, 200, 160, 50,300,100,200],
                    },
                ],
            },
        }

        
    },
    computed: {},
    watch: {},
    methods: {
        showchart() {
            let myChart = echarts.init(document.getElementById('detailchart'))
            myChart.setOption(this.option)
        },
    },
    created() {},
    mounted() {
        this.showchart()
    },
    beforeCreate() {},
    beforeMount() {},
    beforeUpdate() {},
    updated() {},
    beforeDestroy() {},
    destroyed() {},
    activated() {},
    components: {},
}
</script>

<style lang="scss" scoped>
.middle {
    width: 100%;
    height: 33%;
    // border: 1px solid red;
    margin-top: 20px;
    .raining {
        width: 100%;
        height: 25px;
        // border: 1px solid red;
        background: url('../../../../../../../src/assets/images/home/top.png') no-repeat center;
        background-size: 99% 100%;
        p {
            margin-left: 15px;
            font-family: OPPOSans;
            font-size: 18px;
        }
    }
    .level {
        width: 100%;
        height: 60px;
        // border: 1px solid red;
        margin-top: 20px;
        display: flex;
        justify-content: space-between;
        .level-content {
            width: 25%;
            // height: 60px;
            // border: 1px solid red;
            // text-align: center;
            font-family: OPPOSans;

            .level-top {
                span:nth-child(1) {
                    font-size: 20px;
                    line-height: 32px;
                    color: #e8effb;
                    margin-left: 14px;
                }
                span:nth-child(2) {
                    font-size: 18px;
                    color: #e8effb;
                    opacity: 0.4;
                    margin-left: 2px;
                }
            }
            .shuiwei {
                font-size: 14.4px;
                line-height: 25px;
                letter-spacing: 0.6px;
                margin-left: 14px;
                color: #e8effb;
            }
        }
        .level-content:nth-child(1) {
            width: 20%;
        }
        .level-content:nth-child(4) {
            width: 22%;
            // text-align: right;
        }
    }
}
</style>
