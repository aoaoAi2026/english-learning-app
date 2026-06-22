import os

DATA_DIR = r'e:\internal_safe\english-learning-app\english-learning-app\src\services\data'

# Grade 1-2 用低难度模板（difficulty 1-2, learningStage recognition）
# Grade 3-4 用中等模板（difficulty 1-3）
# Grade 5-6 用中高级模板（difficulty 2-4）
# Grade 7-9 用高级模板（difficulty 3-5）


def get_template(grade, part_num, export_name):
    # 根据年级选默认难度范围说明
    if grade <= 2:
        diff_range = '1-2'
        stage_default = "'recognition'"
        freq_default = "'low'"
    elif grade <= 4:
        diff_range = '1-3'
        stage_default = "'recognition'"
        freq_default = "'medium'"
    elif grade <= 6:
        diff_range = '2-4'
        stage_default = "'understanding'"
        freq_default = "'medium'"
    else:
        diff_range = '3-5'
        stage_default = "'application'"
        freq_default = "'high'"

    return f'''/// <reference types="vite/client" />

import type {{ WordEntry, ExampleSentence }} from '@/types'

function a(accent: 'uk' | 'us', w: string): string {{ return `speech:${{accent}}:${{w}}` }}
function ex(en: string, zh: string):