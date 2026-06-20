"""_mk_pack.py - 从紧凑数据创建一个 pack 模块

用法: python3 _mk_pack.py <pack_name> <topic> <rows_per_call>
然后将数据粘贴到标准输出，重定向到文件。

我们在这个脚本里内置一个 pack 数据列表（大约 300 条紧凑条目），
脚本可以作为 python 模块运行，直接输出 pack 内容到 stdout。
"""
from __future__ import annotations
import sys

PACK_HEADER = '''"""pack module - auto generated vocabulary pack"""
from __future__ import annotations
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from _pack_builder import build_entries

ROWS = [
'''

PACK_FOOTER = '''
]


def PACK(seen=None):
    """展开 ROWS -> tuple 列表"""
    return build_entries(ROWS)
'''


def make_tuple(w, g, t, d, pos, cn, en, tip, s1e, s1z, s2e, s2z):
    """构造 python tuple 字面量字符串"""
    def q(s): return repr(s)
    return f'    ({q(w)}, {g}, {q(t)}, {d}, {q(pos)}, {q(cn)}, {q(en)}, {q(tip)}, {q(s1e)}, {q(s1z)}, {q(s2e)}, {q(s2z)}),'


def main():
    # 这个文件用于复用，不直接生成 pack 数据（数据放在其他 pack 文件中）
    # 保留此脚本作为 format 工具。
    print(PACK_HEADER)
    print("# placeholder rows")
    print(PACK_FOOTER)


if __name__ == "__main__":
    main()
