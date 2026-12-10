import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
import numpy as np

plt.rcParams['font.sans-serif'] = ['Noto Sans CJK SC', 'Microsoft YaHei', 'SimHei', 'Arial Unicode MS']
plt.rcParams['axes.unicode_minus'] = False
plt.rcParams['figure.dpi'] = 130

# ============ 数据（单位 ms，取平均耗时 Avg）============
# Colab Tesla T4（来自 nsys 截图，ns -> ms）
T4_v1 = {'matmul_gate_kernel': 7.2354, 'rownorm_partial_kernel': 0.2645, 'finish_columns_kernel': 0.0069}
T4_naive = {'naive_gemm': 72.6106, 'naive_gate': 0.5496, 'naive_rowmax': 0.8954,
            'naive_rownorm': 0.5526, 'naive_colsum': 0.4354}
# RTX 3050 Laptop（来自你贴的表格）
RTX_v1 = {'matmul_gate_kernel': 7.802, 'rownorm_partial_kernel': 0.400, 'finish_columns_kernel': 0.007}
RTX_naive = {'naive_gemm': 78.549, 'naive_gate': 0.793, 'naive_rowmax': 1.588,
             'naive_rownorm': 0.766, 'naive_colsum': 0.447}

C_V1 = '#D1495B'; C_NAIVE = '#4C78A8'
STAGE_LABEL = {'matmul_gate_kernel': '① GEMM + ② gate\n(fused)', 'rownorm_partial_kernel': '③ rownorm + ④a colsum partial',
               'finish_columns_kernel': '④b finish columns'}

def clean(ax):
    for s in ('top', 'right'): ax.spines[s].set_visible(False)
    ax.grid(axis='x', ls='--', alpha=.3); ax.set_axisbelow(True)

# ---------- 图1：v1 时间花在哪里 ----------
def fig1(v1, gpu, fname):
    names = list(v1); vals = np.array(list(v1.values())); pct = vals / vals.sum() * 100
    cols = ['#D1495B', '#EE9B8F', '#B8C5D6']
    fig, ax = plt.subplots(figsize=(9, 3.6))
    y = np.arange(len(names))[::-1]
    ax.barh(y, vals, color=cols, height=.55)
    for yi, v, p in zip(y, vals, pct):
        ax.text(v + vals.max() * .015, yi, f'{v:.3f} ms  ({p:.1f}%)', va='center', fontsize=11)
    ax.set_yticks(y); ax.set_yticklabels([STAGE_LABEL[n] for n in names], fontsize=10)
    ax.set_xlim(0, vals.max() * 1.35); ax.set_xlabel('Average kernel time (ms)')
    ax.set_title(f'v1: where does the time go?  ({gpu})', fontsize=13, weight='bold', loc='left')
    clean(ax); fig.tight_layout(); fig.savefig(fname, dpi=200); plt.close(fig)

# ---------- 图2：naive vs v1 各阶段对比 ----------
def fig2(naive, v1, gpu, fname):
    s1n = naive['naive_gemm'] + naive['naive_gate']
    s2n = naive['naive_rowmax'] + naive['naive_rownorm'] + naive['naive_colsum']
    s1v = v1['matmul_gate_kernel']
    s2v = v1['rownorm_partial_kernel'] + v1['finish_columns_kernel']
    stages = ['Stage 1+2\nGEMM + gate', 'Stage 3+4\nrowmax / rownorm / colsum', 'End-to-end\n(sum)']
    nv = [s1n, s2n, s1n + s2n]; vv = [s1v, s2v, s1v + s2v]
    fig, axs = plt.subplots(1, 2, figsize=(14, 5), gridspec_kw={'width_ratios': [1.1, 1.5]})

    # 左：100% 堆叠柱，看各 kernel 占比
    ax = axs[0]
    pal_n = ['#2F5D8C', '#6A9BC9', '#9CC0E0', '#C5DAEE', '#E3EDF7']
    keys_n = ['naive_gemm', 'naive_gate', 'naive_rowmax', 'naive_rownorm', 'naive_colsum']
    pal_v = ['#D1495B', '#EE9B8F', '#F6C9C2']; keys_v = list(v1)
    tn, tv = sum(naive.values()), sum(v1.values())
    for xi, keys, pal, d, tot in ((0, keys_n, pal_n, naive, tn), (1, keys_v, pal_v, v1, tv)):
        b = 0
        for k, c in zip(keys, pal):
            p = d[k] / tot * 100
            ax.bar(xi, p, bottom=b, color=c, width=.6, edgecolor='white', label=k)
            if p > 4: ax.text(xi, b + p / 2, f'{p:.1f}%', ha='center', va='center', fontsize=10,
                              color='white' if c in ('#2F5D8C', '#D1495B') else '#222')
            b += p
    ax.set_xticks([0, 1]); ax.set_xticklabels([f'naive\n{tn:.2f} ms', f'v1\n{tv:.2f} ms'])
    ax.set_ylabel('Share of total time (%)'); ax.set_ylim(0, 100)
    ax.set_title('Where the time goes (share)', loc='left', weight='bold')
    ax.legend(fontsize=7.5, frameon=False, loc='center left', bbox_to_anchor=(1.0, .5))
    for s_ in ('top', 'right'): ax.spines[s_].set_visible(False)

    # 右：分阶段分组柱（对数轴）+ 加速比
    ax = axs[1]; x = np.arange(3); w = .36
    ax.bar(x - w/2, nv, w, color=C_NAIVE, label='naive')
    ax.bar(x + w/2, vv, w, color=C_V1, label='v1')
    ax.set_yscale('log')
    for xi, a, c in zip(x, nv, vv):
        ax.text(xi - w/2, a * 1.12, f'{a:.2f}', ha='center', fontsize=9)
        ax.text(xi + w/2, c * 1.12, f'{c:.2f}', ha='center', fontsize=9)
        ax.annotate(f'{a/c:.1f}×', (xi, max(a, c) * 2.6), ha='center', fontsize=13, weight='bold', color='#222')
    ax.set_xticks(x); ax.set_xticklabels(stages); ax.set_ylabel('Avg time (ms, log scale)')
    ax.set_ylim(min(vv) * .5, max(nv) * 12)
    ax.set_title('Per-stage comparison & speedup', loc='left', weight='bold'); ax.legend(frameon=False)
    for s in ('top', 'right'): ax.spines[s].set_visible(False)
    ax.grid(axis='y', ls='--', alpha=.3)
    fig.suptitle(f'naive vs v1  ({gpu})', fontsize=14, weight='bold', x=.01, ha='left')
    fig.tight_layout(); fig.savefig(fname, dpi=200); plt.close(fig)

# ---------- 图3：v1 在两块 GPU 上的对比 ----------
def fig3(a, b, na, nb, fname):
    keys = list(a); x = np.arange(len(keys)); w = .36
    fig, ax = plt.subplots(figsize=(9, 4.5))
    ax.bar(x - w/2, [a[k] for k in keys], w, color='#76B7B2', label=na)
    ax.bar(x + w/2, [b[k] for k in keys], w, color='#F28E2B', label=nb)
    for xi, k in zip(x, keys):
        ax.text(xi - w/2, a[k] * 1.12, f'{a[k]:.3f}', ha='center', fontsize=9)
        ax.text(xi + w/2, b[k] * 1.12, f'{b[k]:.3f}', ha='center', fontsize=9)
    ax.set_yscale('log'); ax.set_xticks(x); ax.set_xticklabels([k.replace('_kernel', '') for k in keys])
    ax.set_ylabel('Avg time (ms, log scale)'); ax.set_ylim(.003, 30)
    ax.set_title('v1 kernels across GPUs', loc='left', weight='bold', fontsize=13)
    ax.legend(frameon=False)
    for s in ('top', 'right'): ax.spines[s].set_visible(False)
    ax.grid(axis='y', ls='--', alpha=.3); fig.tight_layout(); fig.savefig(fname, dpi=200); plt.close(fig)

if __name__ == '__main__':
    out = '/mnt/user-data/outputs/'
    fig1(T4_v1, 'Colab Tesla T4', out + 'fig1_v1_breakdown_T4.png')
    fig2(T4_naive, T4_v1, 'Colab Tesla T4', out + 'fig2_naive_vs_v1_T4.png')
    fig1(RTX_v1, 'RTX 3050 Laptop', out + 'fig1_v1_breakdown_RTX3050.png')
    fig3(T4_v1, RTX_v1, 'Tesla T4 (Colab)', 'RTX 3050 Laptop', out + 'fig3_v1_T4_vs_RTX3050.png')
    if RTX_naive:
        fig2(RTX_naive, RTX_v1, 'RTX 3050 Laptop', out + 'fig2_naive_vs_v1_RTX3050.png')
