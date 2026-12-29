/**
 * Browser half of the Git Graph bundle.
 *
 * Plain-JavaScript closure factory for the DSH client module loader. The
 * launcher mounts in `conversation.session.header.actions` (title-adjacent,
 * after the agent preset) for open Sessions, and in
 * `conversation.header.leading` (top-left of the conversation area, right of
 * the sidebar) for new/blank conversations whose header chrome is hidden.
 * The worktree glyph of a Session that started in its own worktree is
 * restored in the session list's `sidebar.session.row.trailing` seat.
 */
window.__ModuleLoader__.load({
  id: '@neo_wan/dsh-git-graph',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const Fragment = React.Fragment
    const { useState, useEffect, useMemo, useRef, useCallback, useSyncExternalStore } = React

    const API = 'dsh-git-graph/api'
    const STORE_KEY = 'dsh-git-graph:settings:v1'
    // User-supplied sidebar toggle icons (200x200 transparent PNGs), embedded
    // as data URLs and applied as CSS masks so they follow the theme color.
    const SIDEBAR_OPEN_ICON = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKYElEQVR4AeydDXbiOBAGY06RcJmdPVnIyTJzGZJTwPaXZ2dJhoB/pFZLqn3WMxhbUlerkO2wnt0D/0EAAj8SQJAf0fABBB4eEIRRAIEbBBDkBhw+ggCCMAYgcINARkFutMpHEKiEAIJUkii6WYYAgpThTquVEECQShJFN8sQQJAy3Gm1EgJ1ClIJXLpZPwEEqT+HRJCRAIJkhEvV9RNAkPpzSAQZCSBIRrhUXT8BBPmWQ95C4JIAglzS4DUEvhFAkG9AeAuBSwIIckmD1xD4RgBBvgHhLQQuCSDIJY28r6m9QgIIUmHS6LIfAQTxY01LFRJAkAqTRpf9CCCIH2taqpAAglSYtL+7zJZcBBAkF1nqbYIAgjSRRoLIRQBBcpGl3iYIIEgTaSSIXAQQJBfZVurtPA4E6XwAEP5tAghymw+fdk4AQTofAIR/mwCC3ObDp50TqE6Qx8fHX/v9/vnp6el1Kvb+TNmHYzDlR2vLz7PKpW81vA4viIRQGSGfd7vdq4E9DMPwayr2niUggSk/Wlv3DiomyXnM5bO9D7+EFkQgJYTKCDk8UDp4n8CYy4NksRJalJCCCJqV8wjyPnH2qJlAaFFCCaJTKYlh2dZ0bCuWjgiEFCWMICbGs06lOhoQhHqdgETZetp1veYVW0MIIjms78waBoHlg0AYSYoLogtxQ4IcBoHlC4HDODa+bPR+U1QQzRxciHunvJ72NDY0Rkr2uJggY+DMHCWzX0fbRU+3igiCHP+PzNPp9O/xeBxaLIpNxaI9nM/n37Zeuxx0h3PtwVuO+1uQLbXNP5aZYz6ravd8f3//rWLyv7y9vX18EVgwq3Jf6g6nuyDj7GGcWHokIFmsDBb7YlFKjB13QdaAsWNYGiNgkrxYSEslWbq/NbFtcRWkxDfANjwcnZPAGkm8b/26CmKw3b8BrE2WwASWSqJbv54X7G6CaPYInCe6VpCAJNl4lytb790EMQC/skVBxdUTsPGha5JZcdgs4vZbLTdBLCgEmZX+PnfS7WCLfNYpuOdYchGE0ytLPctdAjrVurvTuIPXdYiLIGNMrCBwl4Cdas36i7v94fCfu5Ul2MFFEAs69+lVAhRUEYGAjZVZ1yK2n8uYchEkAnj6AIE1BJoVxL5hfi8tawByTNsEXATxuusgIfTrUbvYG/TjuKVFx+l4S/msuym2H0tiAuPdrLu1eo0pF0HuRptmh4OEmAv4pyZ1vImi82Ak+QlSR9ubEWQc1MlSp/o0Iz08JKuSiiok0IogWb7tTRDNJBWmlS6nItCKIKl4UA8EvhBoQhC7sP7zJapEb3Q9kqgqqqmUQBOC2B2NLD9e4ycylY7qhN1uRZAsf1W1a5As9X7mjxfhCTQhiCin/j/NNHvYzIQggttxaUYQDWYb1PpHZDadbulXoqNsWe6MdTzWqgy9GUEu6OtBYxLl4x9q0WCfWyTYbrd7lWwX9fGyYwItCvKZTg30JeXzQF5AYCTQtCBjjF2uCDoNAQRJw5FaGiWAII0mlrDSEECQNByppVECCNJoYgkrDQEEScOxp1q6ihVBuko3wS4lgCBLibF/VwQQpKt0E+xSAgiylBj7d0UAQbpKd/Rg4/WvWUHO5zPPxYo33qrrUVOCSIrT6fTxj0XqEUBLy/F4HHS8ZfFghQUCDy0JwnOxGNDJCTQjiH37J31Ej+rTjJScOBVWRaAVQbKcEpkgSaWramS01tmV8bQiyMrwOQwCtwk0IYhdWPNcrNt55tOVBJoQZBiGTQ9q+Indfr/PUu9P7bE9HoFWBMnyeB67BslSb7xhQI9+ItCEIApOTy7ROlXR7GEzE4KkAlppPXMEqSI0DWYb1Hrcz6bTIp6LVUW63TrZjCAXxHgu1gUMXm4j0KIgn0Q0qywpnwfyAgIjgaYFGWNkBYHVBBBkNToO7IFAYUF6QEyMNRNAkJqzR9+zE0CQ7IhpoGYCCFJz9uh7dgIIkh0xDdRMoF1Bas4KfQ9DAEHCpIKORCSAIBGzQp/CEECQMKmgIxEJIEjErNCnMAQQZEUqOKQfAgjST66JdAUBBFkBjUP6IYAg/eSaSFcQQJAV0DikHwIIEivX9CYYAQQJlhC6E4sAgsTKB70JRgBBgiWE7sQigCCx8kFvghFAkGAJydcdal5DAEHWUOOYbgggSDepJtA1BBBkDTWO6YYAgnSTagJdQwBB1lDjmK8EGn6HIA0nl9C2E0CQ7QypoWECCNJwcgltOwEE2c6QGhomgCANJ7eF0ErHgCClM0D7oQkgSOj00LnSBBCkdAZoPzQBBAmdHjpXmgCClM4A7ZciMKtdBJmFiZ16JYAgvWaeuGcRQJBZmNipVwII0mvmiXsWAQSZhYmdeiWwTpBeaRF3dwQQpLuUE/ASAgiyhBb7dkfARZDz+fy7O7IEvIrA4+PjrzkHeo0pF0HmBMw+EIhIIJwgESHRJz8Cu93uH7/W7rfkIsgwDJxi3c8FexgBO3WadYrlNaZcBDmdTn8sdhYI3CVgA3+WIHcrSrSDiyDv7+/MIIkS1nI1+/3+eW58x+PxZe6+W/ZzEUQdtKkTSQSCcovA4daH02eeY8lTEBfjJ4hX1mwKTGDJ7GGnYW5ftm6CBM4NXStMYJRj1uyhrnqdXqktN0F0HeI5NSo4SnwCS+WwiGaLZPtuXtwEUU/f3t7+1ZoCARFYIceD5+yhProKogatuH4DWHsswQjo5yRPT0+v1q2lY2Hp/tbEtsVdEO9vgG145h7NfnMJaNawv5a/2oX24r93lBg77oIIpP3hkFMtgWi8aKaYimYMk+NsIa+dBdYeZ02uX4oIogt263KRgK3dUIu+TTVwWiyKbSprZoyLRB1KzB5qv4ggangMGEkEg3KLQDE51KligqhxScKtX5GgXCOgsaExcu0zr21FBVGQ461fZhLBuFb63XYYx0ZRAsUFUfTjtwSSCAZFBIqeVqkDUwkhiDqDJKJA0R3OcSyEgBFGENEQGCuDvWY2MQidLZo1hvEOZ5jQQwkyUTFJXqwgygSk4fV4IT5YvkP+2jukINN4EDQrH6II5LSddRoCpWpRLnUqpRLhQvwWh9CCTB03SV4E0tYfstj2gyBPxd6zBCQw5Udr695BQiiHyqVOpVRse+ilCkEuCRpgnX59CCPQKrZNUzTleAzFQLmZiuXopQYhLseaXlcniDpNgYAXAQTxIk07VRJAkCrTFr7TzXQQQZpJJYHkIIAgOahSZzMEEKSZVBJIDgIIkoMqdTZDAEGaSWUvgfjGiSC+vGmtMgIIUlnC6K4vAQTx5U1rlRFAkMoSRnd9CSCIL29ai0zgSt8Q5AoUNkFgIoAgEwnWELhCAEGuQGETBCYCCDKRYA2BKwQQ5AoUNkFgIpBKkKk+1hBoigCCNJVOgklNAEFSE6W+pgggSFPpJJjUBBAkNVHqa4pABYI0xZtgKiOAIJUljO76EkAQX960VhkBBKksYXTXlwCC+PKmtcoI9C1IZcmiu/4EEMSfOS1WRABBKkoWXfUngCD+zGmxIgIIUlGy6Ko/AQTJxJxq2yDwHwAAAP//BYBj9AAAAAZJREFUAwAtbWXcM9pF4wAAAABJRU5ErkJggg=='
    const SIDEBAR_COLLAPSE_ICON = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAKLUlEQVR4AeydCXLbOBAAmf3YOi/L5mXJz7LouFi+KBEAQQLEtEuIKArX9EyTcmJX/ln8koAEHhJQkIdofEMCy6IgVoEEnhBQkCdwfEsCCmINSOAJgRMFebKqb0ngJgQU5CaJcpt9CChIH+6uehMCCnKTRLnNPgSuEOQlhfbrXfuTjm3LIoM6Bmst/Uh1REtP5z3OEmSVgiIgIF6v7Xg0zhCZwFpH/yUINGoMUWjpVNtHa0HYPELQOG67W2eTwDYBRKGtsmz3qjjbShBkQAoaxxVbcYgEmhBYRWlShy0EYSOK0SS3TtKQADV5+GPXUUHYABtpGJdTSaAZAe4m1Gj1hEcEYWE2UL34iAPd03QEqFFqtSqwWkFYkIWrFnWQBC4mQK1Ss8XL1gjC9xwsWLyYAyTQkQA1S+0WbaFGkCoTi3ZlZwmcQ6C4dksFYYFiC8+J1VklUEyA2qVlDywVhNtU9uQPOv5O5yM2Y16WowyWBl9c5LOnKRGkaOJPOwDM93TuW2o825ZFBuUMqB8a7Gov1txBaKkU9x8lguzPtt2DQAgISbZ7eFYCZQSopZ9pCLWVnoof2Rf7EkFqNoMYBFIcgQMkkEGA2uKOktH1Q5fmd5Bs495tA6Ew/d0pDyVwCgEuxKUTZ0lScgcp2QByYHfJGPtWEwg/kAsxrQRE1kU/V5As20p2Z18JNCZwygU5V5DSWE7ZbOkm7B+KQOkdJAtOriDeQbJw2qkzgRJJsmo6V5CSuEs2WTKvfSVwOYEzBLk8CBc8kUDwqRUkeAEY/nMCCvKcj+8GJzC6IHwjxd9X82u9ERqx0og7eGmOEf6oglAgqxD8oyOvIzRipa2xE/MYlRJ0FyMKwhWUAoleHMQ/NYc7ODeiIFxB78Duqj1ywbhqLdf5RGA0QSyGTwlKL7mT0NKhj6sJjCaIhbBdAV44trmcflZBTkfsAncmMJogd2bp3sch0GwnCtIMpRPNSEBBZsyqMTUjoCDNUDrRjAQUZMasGlMzAgrSDKUTzUjgqyAzRmlMEqgkoCCV4BwWg4CCxMizUVYSUJBKcA6LQUBBYuTZKCsJXCpI5R4dJoFuBBSkG3oXvgMBBblDltxjNwIK0g29C9+BgILcIUvusRuBWQTpBtCF5yagIHPn1+gOElCQgwAdPjcBBZk7v0Z3kICCHATo8LkJKMhufu0QmYCCRM6+se8SUJBdRHaITEBBImff2HcJKMguIjtEJqAgPbPv2sMTUJDhU+QGexJQkJ70XXt4AgoyfIrcYE8CCtKTvmsPT0BBhk9R3QYd1YaAgrTh6CyTElCQSRNrWG0IKEgbjs4yKQEFmTSxhtWGgIKUc/ydhvB/ufOcDsM9QgWsIPnpRopvqfv31H6mxjOvOZ9e+piRgILkZRUZkGKrN+eVZIvMBOcUZD+JyLH3cQpJ9vrsr2SP4QgoyPOU5MixzkDf9djnSQgoyONEUvCld4XS/o9XD/nOeEEryHZOauTYnsmztyagIF/Td0SOl6/TeebOBBTkY/aOyPFxJl9NQUBB3tJ4VI4fb1N5NAsBBXnNZAs5/LeQV5Zj/lm5KwVZFuWoLJ4Iw6ILohwRqvxAjJEFUY4DhRNlaFRBlCNKhR+MM6IgynGwaCINzxFkJh7KMVM2L4glkiDKcUFBzbZEFEGUY7bKvSieCIIox0XFNOMyswuiHDNW7YUxdRbk1Ej50Y8jv5/Bz1Yxx6mbdPKxCcwsCL8GW0tfOWrJTTZuVkG8c0xWqL3CmVWQWp78wpMfq2rpTThOQT4mlTsP39h/POursARmFeRlWRbuBkvFl5JUQJt1yKyCkC++0ea5pilJDbUJx8wsCHcQJZmwaK8MaWZB4Mg33EoCCVsVgdkFAYqSQMFWRSCCIIBpKgkT2mIQiCII2VQSKNiKCEQSBDBKAgVbNoFoggBGSaBgyyIQURDAKAkUbLsEogoCmBElYV+2gQhEFoQ0KAkUbA8JRBcEMEoCBdsmAQV5xdJCEuZ4nc0/pyGgIG+ppMCP/FjKkd9gfNuFR0MRUJCP6TgqCT8F/HHGYV65kRoCCvKV2lFJvs7omdsSUJDt1NVKwo/Yb8/o2VsSUJDHaSuV5Mj3L4934TtdCSjIc/wlknj3eM7ylu8qyH7aciTh7hFXkH2Gt+2hIHmpQ5JfqSsipKe/D4SgcZ73/570j7kIKEh+PpEBEf6kITTEoHE+nfIxIwEFmTGrxtSMgII0Q+lEMxJQkBmzOlFMvUNRkN4ZcP2hCSjI0Olxc70JKEjvDLj+0AQUZOj0uLneBBSkdwZcvxeBrHUVJAuTnaISUJComTfuLAIKkoXJTlEJKEjUzBt3FgEFycJkp6gE6gSJSsu4wxFQkHApN+ASAgpSQsu+4QgoSLiUG3AJAQUpoWXfcASGEyRcBgx4aAIKMnR63FxvAgrSOwOuPzQBBRk6PW6uNwEF6Z0B1x+aQCRBhk6EmxuTgIKMmRd3NQgBBRkkEW5jTAIKMmZe3NUgBBRkkES4jTEJKEiTvDjJrAQUZNbMGlcTAgrSBKOTzEpAQWbNrHE1IaAgTTA6yawEFGT0zLq/rgQUpCt+Fx+dgIKMniH315WAgnTF7+KjExhNkN+jA+u0P7l0Aj+aIJ0wxFzWqPcJjCbI9/0th+vB3eNnuKgHCXg0QcCiJFB4a8rxxuLyoxEF4YqJJDxfDmSgBYlfDp0TMqIgIFmLgwL5L52I1Ih5bXBI4fvoRWBUQVYeFAgfMSI1YqatDO74PM2eRxdkGtAGck8CCnLPvLnriwgoyEWgXeaeBHIFKflM/HJPFO56AgIltZdV07mClLIr2Wjp3PYPTeBh8KfU3FmC/HgYhm9I4BwC/xZO2/QOwl+zlqyPzbSSMfaVQC0BLsj8W1nt+Ifjcu8gWbZ9WuVXeq0kCYKP0wnUyJF10c8VhAhrJcFuxtsk0JoAF+A/FZNm13KJIFnGbWwWu5GEYDbe9pQEiglQS3xCoRUPTgO2BUlvfH6UCMKktM9z5LxGEoLBdhrHtmWRQTmDtX6QJKf2tvpkX+xLBGGh7Inp/KQRnG1ZZFDOYDn4xcU6e4pSQbiD0LIXsKMEBiNQdJEvFYRYixZggE0CgxDg1wiKtlIjCHeQ4oWKdmVnCbQnwEcrardo5hpBWICFWJBjmk0CIxOgVqs++dQKAgwWZGGObRIYlQA1Sq1W7e+IICzIwmyAY5sERiNAbVKj1fs6KggLswG+J+FjF69tEuhNgFqkJqnNQ3tpIQgbWDeEsby2SaAHgbUOkYPjw3toJci6EYz9ll4gCi0dHn04XgK7BJABKWgc7w7I7dBakHVdRKG9l4WN09Y+PkughgA1tDaEoMZ45lzNfE/HnCXI+0URhUYQNAKyLYsM6hhQQ2s7RYrl3dcVgrxbzkMJ3IuAgtwrX+72YgKxBbkYtsvdj4CC3C9n7vhCAgpyIWyXuh8BBblfztzxhQQU5ELYLnU/AgpyUs6cdg4C/wMAAP//bd/w3QAAAAZJREFUAwCC6wS+HDBxEAAAAABJRU5ErkJggg=='

    const ZH = {
      'open': 'Git Graph',
      'openHint': '打开 Git Graph',
      'title': 'Git Graph',
      'subtitle': '提交、分支、标签与远程',
      'close': '关闭',
      'refresh': '刷新',
      'refreshing': '正在刷新…',
      'fetch': '抓取',
      'fetching': '正在抓取…',
      'fetchShort': '抓取',
      'pull': '拉取（仅快进）',
      'pulling': '正在拉取…',
      'pullShort': '拉取',
      'push': '推送',
      'pushing': '正在推送…',
      'pushShort': '推送',
      'search': '搜索提交、作者或哈希',
      'searchEmpty': '没有匹配的提交',
      'allBranches': '全部分支',
      'branches': '分支',
      'showAll': '显示全部',
      'branchFilterPlaceholder': '搜索并多选分支…',
      'branchFilterEmpty': '没有匹配的分支',
      'branchFilterHint': '可多选',
      'branchFilterSelected': '已选 {count} 项',
      'branchFilterDone': '完成',
      'refKindLocal': '本地',
      'refKindRemote': '远程',
      'refKindTag': '标签',
      'refKindHead': 'HEAD',
      'refKindCommit': '提交',
      'listSeparator': '、',
      'currentBranch': '当前分支',
      'localBranches': '本地分支',
      'remoteBranches': '远程分支',
      'tags': '标签',
      'noRefs': '没有引用',
      'newBranch': '新建分支',
      'newTag': '新建标签',
      'loading': '正在读取仓库…',
      'loadingCommit': '正在读取提交详情…',
      'loadingChanges': '正在读取未提交更改…',
      'loadingGraph': '正在读取提交…',
      'notRepo': '当前工作区不是 Git 仓库',
      'notRepoHint': '在终端中运行 git init，或切换到一个 Git 工作区。',
      'emptyRepo': '还没有提交',
      'emptyRepoHint': '创建第一个提交后，刷新此面板。',
      'retry': '重试',
      'loadMore': '加载更多',
      'commits': '{count} 个提交',
      'commit': '提交',
      'commitDetails': '提交详情',
      'colGraph': '图谱',
      'colDescription': '描述',
      'colDate': '日期',
      'colAuthor': '作者',
      'colCommit': '提交',
      'working': '工作区未提交',
      'workingCount': '{count} 个文件有未提交更改',
      'workingClean': '工作区干净',
      'worktrees': '工作树',
      'sessionWorktreeBadge': '在自己的工作树中 · {branch}',
      'worktreeCurrent': '当前',
      'worktreeUnavailable': '无法读取改动',
      'worktreeUnregistered': '将此目录添加为 DSH 工作区后可查看改动',
      'worktreesLoadError': '无法读取工作树：{reason}',
      'worktreesHostRestart': '当前 DSH 服务尚未加载工作树接口。请完整退出并重新启动 DeepSeek Harness。',
      'worktreeCreatorBranch': 'DSH 分支',
      'worktreeCreatorSession': 'DSH 会话',
      'openWorktreeConversation': '打开对话',
      'openWorktreeConversationCount': '打开对话（{count} 个）',
      'chooseWorktreeConversation': '选择要跳转的会话',
      'sessionId': '会话 ID',
      'sessionCreatedAt': '创建时间',
      'sessionCwd': '工作目录',
      'sessionBinding': '关联方式',
      'sessionBindingWorkdir': '工作目录',
      'sessionBindingCreation': '创建记录',
      'sessionLive': '运行中',
      'sessionOpen': '打开',
      'newWorktreeConversation': '新建对话',
      'worktreeConversationCreateFailed': '新建对话失败：{reason}',
      'worktreeConversationArchived': '对话已归档，不能直接打开；请先在会话列表中取消归档',
      'deleteWorktree': '删除工作树…',
      'deleteWorktreeTitle': '删除工作树',
      'deleteWorktreeLead': '将永久删除以下工作树目录：',
      'deleteWorktreePath': '工作树路径',
      'deleteWorktreeBranch': '所在分支',
      'deleteWorktreeRemove': '删除：',
      'deleteWorktreeRemoveValue': '工作树目录及其中的已忽略文件',
      'deleteWorktreeKeep': '保留：',
      'deleteWorktreeKeepValue': '分支 {branch} 及其提交',
      'deleteWorktreeIrreversible': '此操作无法撤销。',
      'deleteWorktreeCheck': '我确认删除此工作树（分支保留）',
      'deleteWorktreeConfirm': '删除工作树',
      'worktreeDeleted': '已删除工作树：{name}',
      'deleteWorktreeWorkspaceNote': '该工作树是已注册的 DSH 工作区，其工作区登记也会一并移除。',
      'worktreeWorkspaceCleanupFailed': '工作树已删除，但 DSH 工作区登记移除失败：{reason}',
      'repositories': '仓库',
      'worktreeHere': '本对话',
      'author': '作者',
      'committer': '提交者',
      'date': '时间',
      'parents': '父提交',
      'refs': '引用',
      'changedFiles': '更改的文件',
      'noFiles': '没有文件更改',
      'diff': '差异',
      'selectFile': '选择一个文件查看差异',
      'selectCommit': '选择一个提交查看详情',
      'loadingDiff': '正在读取差异…',
      'diffEmpty': '没有可显示的差异',
      'diffTruncated': '差异过大，已截断显示。',
      'copyHash': '复制哈希',
      'copied': '已复制',
      'checkout': '检出',
      'checkoutCommit': '检出此提交（分离 HEAD）',
      'checkoutRef': '检出 {name}',
      'createBranchHere': '在此新建分支…',
      'createBranchCheckoutHere': '在此新建并检出分支…',
      'createBranch': '新建并检出分支',
      'checkoutAfterCreate': '创建后检出',
      'branchName': '分支名',
      'branchNamePlaceholder': '例如 feature/git-graph',
      'startPoint': '起点',
      'create': '创建',
      'cancel': '取消',
      'confirm': '确认',
      'merge': '合并到当前分支',
      'rebase': '将当前分支变基到此',
      'cherryPick': '拣选此提交',
      'revert': '回滚此提交',
      'reset': '重置当前分支…',
      'resetSoft': '软重置（保留暂存区与工作区）',
      'resetMixed': '混合重置（保留工作区）',
      'resetHard': '硬重置（丢弃工作区更改）',
      'resetTitle': '重置当前分支',
      'resetBody': '将当前分支重置到 {short}。此操作会移动分支指针。',
      'resetHardWarning': '硬重置会永久丢弃工作区和暂存区中未提交的更改。',
      'tag': '打标签…',
      'tagHere': '在此提交上打标签…',
      'tagName': '标签名',
      'tagMessage': '标签说明（可选，填写后会创建附注标签）',
      'tagMessagePlaceholder': '例如 v1.2.0',
      'deleteTag': '删除标签',
      'renameBranch': '重命名分支…',
      'rename': '重命名',
      'deleteBranch': '删除分支',
      'forceDelete': '强制删除',
      'deleteBranchBody': '删除本地分支 {name}？未合并的分支需要强制删除。',
      'deleteTagBody': '删除标签 {name}？',
      'compare': '比较两个提交',
      'compareHint': '按住 Ctrl / Cmd 点击第二个提交进行比较',
      'compareTitle': '比较 {from} 与 {to}',
      'compareEmpty': '两个提交之间没有差异',
      'clearCompare': '清除比较',
      'settings': '显示设置',
      'showRemotes': '显示远程分支',
      'showTags': '显示标签',
      'compact': '紧凑行',
      'relativeDates': '相对时间',
      'autoRefresh': '打开时自动刷新',
      'showGraph': '显示提交泳道',
      'repo': '仓库',
      'branch': '分支',
      'detached': '分离 HEAD',
      'worktree': '工作树',
      'mainWorktree': '主工作区',
      'linkedWorktree': '关联工作树',
      'copyPath': '复制路径',
      'worktreePath': '工作树路径',
      'ahead': '领先 {count}',
      'behind': '落后 {count}',
      'dirty': '{count} 个未提交更改',
      'clean': '工作区干净',
      'operation': '进行中的操作：{name}',
      'mergeOp': '合并',
      'rebaseOp': '变基',
      'cherryPickOp': '拣选',
      'revertOp': '回滚',
      'bisectOp': '二分查找',
      'sequencerOp': '序列操作',
      'notRepoShort': '非 Git 仓库',
      'errorTitle': 'Git 操作失败',
      'errorUnknown': '发生未知错误。',
      'errorWorkspace': '该路径不在已注册的工作区中。',
      'errorGitMissing': '未找到 Git。请确认 git 已安装并在 PATH 中。',
      'errorNotRepo': '当前工作区不是 Git 仓库。',
      'errorInvalidRef': '分支或标签名称无效。',
      'errorBadAction': '未知的 Git 操作。',
      'errorBadPath': '文件路径无效。',
      'errorNotFound': '目标不存在或已被移动。',
      'errorDetached': '当前处于分离 HEAD 状态，无法执行该操作。',
      'errorGitFailed': 'Git 命令失败：{message}',
      'hostRestart': '当前 DSH 服务尚未加载新版 Git Graph 接口。请完整退出并重新启动 DeepSeek Harness。',
      'errorSessionUnavailable': 'DSH 会话服务不可用。',
      'errorSessionCreate': 'DSH 未能创建新会话。',
      'errorSessionCwd': '会话已创建，但未能将其工作目录切换到该工作树。',
      'errorWorktreeMain': '不能删除主工作区。',
      'errorWorktreeCurrent': '不能删除当前对话正在使用的工作树。',
      'errorWorktreeLocked': '该工作树已被 Git 锁定，请先在 Git 中解锁。',
      'errorWorktreeDetached': '该工作树不在分支上（分离 HEAD），已拒绝删除以避免丢失提交。',
      'errorWorktreeUnmerged': '该工作树的分支尚未完全合并到其他本地分支或其上游分支，不能删除。',
      'errorWorktreeDirty': '该工作树存在未提交改动或未跟踪文件，不能删除。',
      'actionDone': '操作完成',
      'switched': '已检出 {name}',
      'branchCreated': '已创建分支 {name}',
      'branchCreatedCheckout': '已新建并检出分支 {name}',
      'branchDeleted': '已删除分支 {name}',
      'branchRenamed': '已重命名分支',
      'tagCreated': '已创建标签 {name}',
      'tagDeleted': '已删除标签 {name}',
      'merged': '已合并 {name}',
      'rebased': '已变基到 {name}',
      'cherryPicked': '已拣选 {short}',
      'reverted': '已回滚 {short}',
      'resetDone': '已重置到 {short}',
      'fetched': '抓取完成',
      'pulled': '拉取完成',
      'pushed': '推送完成',
      'noOutput': '命令执行成功。',
      'confirmCheckoutTitle': '检出提交',
      'confirmCheckoutBody': '检出 {short} 会进入分离 HEAD 状态。之后可以创建分支来保留工作。',
      'confirmMergeTitle': '合并',
      'confirmMergeBody': '将 {name} 合并到当前分支？',
      'confirmRebaseTitle': '变基',
      'confirmRebaseBody': '将当前分支变基到 {name}？这会改写当前分支的提交历史。',
      'confirmCherryPickTitle': '拣选提交',
      'confirmCherryPickBody': '将提交 {short} 拣选到当前分支？',
      'confirmRevertTitle': '回滚提交',
      'confirmRevertBody': '创建一个回滚 {short} 的新提交？',
      'danger': '危险操作',
      'workingTree': '工作区',
      'staged': '已暂存',
      'unstaged': '未暂存',
      'untracked': '未跟踪',
      'conflicted': '冲突',
      'modified': '修改',
      'added': '新增',
      'deleted': '删除',
      'renamed': '重命名',
      'fileCopied': '复制',
      'typeChanged': '类型变更',
      'openOnRemote': '在远程打开',
      'noRemote': '没有配置远程仓库',
      'fetchFirst': '先抓取远程分支',
      'searchShort': '搜索',
      'filteredBy': '筛选中：{name}',
      'noChanges': '没有未提交更改',
      'linesAdded': '+{count}',
      'linesRemoved': '-{count}',
      'showMoreActions': '更多操作',
      'authorTime': '作者时间',
      'commitTime': '提交时间',
      'parent': '父提交',
      'diffFor': '差异：{file}',
      'actionMenu': '操作',
      'copyRef': '复制引用名',
      'checkoutThis': '检出',
      'viewDiff': '查看差异',
      'compareWith': '与选中提交比较',
      'selectForCompare': '选为比较基准',
      'tagExists': '标签名已存在。',
      'branchExists': '分支名已存在。',
      'noChangesToCommit': '没有可提交的更改。',
      'operationBlocked': '仓库中有进行中的操作，请先完成或中止它。',
      'noWorkspace': '当前会话还没有工作区',
      'resetHardCheck': '我明白，未提交的更改会永久丢失',
      'abort': '中止操作',
      'abortBody': '中止当前进行中的 Git 操作？未完成的冲突处理会被丢弃。',
      'aborted': '已中止进行中的操作',
      'scm': '源代码管理',
      'commitMessage': '提交消息（Ctrl+Enter 提交）',
      'commitMessagePlaceholder': 'commit message',
      'commitEmpty': '请输入提交消息',
      'stageAll': '暂存全部更改',
      'unstageAll': '取消全部暂存',
      'stage': '暂存此文件',
      'unstage': '取消暂存此文件',
      'discard': '放弃此文件的更改',
      'discardConfirmBody': '放弃 {file} 的未暂存更改？此操作不可撤销。',
      'stagedChanges': '已暂存的更改',
      'unstagedChanges': '更改',
      'committed': '已提交',
      'noStaged': '没有已暂存的更改',
      'noUnstaged': '没有未暂存的更改',
      'collapse': '收起',
      'expand': '展开',
      'collapseScm': '收起源代码管理',
      'expandScm': '展开源代码管理',
      'resizeScm': '拖动调整源代码管理宽度',
      'aiAnalyze': 'AI 分析',
      'aiAnalyzing': '分析中…',
      'aiAnalyzeWorktree': '分析 {name} 的未提交改动',
      'aiPrompt': '这些改动涉及哪些功能？',
      'aiAnalyzeHint': '使用当前对话的模型分析未提交的改动（已暂存、未暂存和未跟踪）。会发送改动差异，且不会修改文件。',
      'aiNoChanges': '没有可分析的未提交改动。',
      'aiUnavailable': '当前没有可用的 AI 模型，请先在模型选择中选择一个模型。',
      'aiTimeout': 'AI 分析超时，请重试。',
      'aiFailed': 'AI 分析失败：{message}',
      'aiHostRestart': '当前 DSH 服务尚未加载 AI 分析接口。请完整退出并重新启动 DeepSeek Harness。',
      'aiTitle': 'AI 分析',
      'aiSubtitle': '{count} 个文件 · {model}',
      'aiSummary': '概要',
      'aiFeatures': '涉及的功能',
      'aiNoFeatures': '没有足够证据将这些改动归到具体功能。',
      'aiOtherChanges': '其他改动',
      'aiLimits': '分析限制',
      'aiConfidence': '置信度',
      'aiConfidenceHigh': '高',
      'aiConfidenceMedium': '中',
      'aiConfidenceLow': '低',
      'aiReanalyze': '重新分析',
      'aiLoadingTitle': '正在分析未提交改动…',
      'aiLoadingBody': 'AI 正在读取暂存、未暂存和未跟踪文件的差异，并将它们归类到相关功能。',
      'aiSnapshotNote': '分析基于开始分析时的工作区快照。AI 可能会出错，请核对证据文件；分析不会修改代码。',
      'aiUnstructured': 'AI 返回了无法结构化解析的内容。',
      'aiFileListTruncated': '改动文件过多，仅列出了前 {count} 个文件。',
      'aiDiffsOmitted': '{count} 个文件只提供了路径，未提供差异内容。',
      'aiDiffTruncated': '部分差异被截断，分析可能不完整。',
      'aiStale': '工作区在分析后又发生了变化，结果可能已过时。请重新分析。',
      'aiViewFileHint': '查看 {file} 的差异',
    }

    const EN = {
      'open': 'Git graph',
      'openHint': 'Open Git graph',
      'title': 'Git Graph',
      'subtitle': 'Commits, branches, tags and remotes',
      'close': 'Close',
      'refresh': 'Refresh',
      'refreshing': 'Refreshing…',
      'fetch': 'Fetch',
      'fetching': 'Fetching…',
      'fetchShort': 'Fetch',
      'pull': 'Pull (fast-forward only)',
      'pulling': 'Pulling…',
      'pullShort': 'Pull',
      'push': 'Push',
      'pushing': 'Pushing…',
      'pushShort': 'Push',
      'search': 'Search commits, authors or hashes',
      'searchEmpty': 'No matching commits',
      'allBranches': 'All branches',
      'branches': 'Branches',
      'showAll': 'Show All',
      'branchFilterPlaceholder': 'Search and select branches…',
      'branchFilterEmpty': 'No matching branches',
      'branchFilterHint': 'Multi-select',
      'branchFilterSelected': '{count} selected',
      'branchFilterDone': 'Done',
      'refKindLocal': 'Local',
      'refKindRemote': 'Remote',
      'refKindTag': 'Tag',
      'refKindHead': 'HEAD',
      'refKindCommit': 'Commit',
      'listSeparator': ', ',
      'currentBranch': 'Current branch',
      'localBranches': 'Local branches',
      'remoteBranches': 'Remote branches',
      'tags': 'Tags',
      'noRefs': 'No refs',
      'newBranch': 'New branch',
      'newTag': 'New tag',
      'loading': 'Reading repository…',
      'loadingCommit': 'Reading commit details…',
      'loadingChanges': 'Reading uncommitted changes…',
      'loadingGraph': 'Reading commits…',
      'notRepo': 'This workspace is not a Git repository',
      'notRepoHint': 'Run git init in a terminal, or switch to a Git workspace.',
      'emptyRepo': 'No commits yet',
      'emptyRepoHint': 'Create the first commit, then refresh this panel.',
      'retry': 'Retry',
      'loadMore': 'Load more',
      'commits': '{count} commits',
      'commit': 'Commit',
      'commitDetails': 'Commit details',
      'colGraph': 'Graph',
      'colDescription': 'Description',
      'colDate': 'Date',
      'colAuthor': 'Author',
      'colCommit': 'Commit',
      'working': 'Uncommitted workspace',
      'workingCount': '{count} files with uncommitted changes',
      'workingClean': 'Working tree clean',
      'worktrees': 'Worktrees',
      'sessionWorktreeBadge': 'In its own worktree · {branch}',
      'worktreeCurrent': 'Current',
      'worktreeUnavailable': 'Changes unavailable',
      'worktreeUnregistered': 'Add this folder as a DSH workspace to view changes',
      'worktreesLoadError': 'Could not load worktrees: {reason}',
      'worktreesHostRestart': 'The running DSH service has not loaded the worktree API. Quit and restart DeepSeek Harness.',
      'worktreeCreatorBranch': 'DSH branch',
      'worktreeCreatorSession': 'DSH session',
      'openWorktreeConversation': 'Open conversation',
      'openWorktreeConversationCount': 'Open conversation ({count})',
      'chooseWorktreeConversation': 'Choose a conversation to open',
      'sessionId': 'Session ID',
      'sessionCreatedAt': 'Created',
      'sessionCwd': 'Working directory',
      'sessionBinding': 'Linked by',
      'sessionBindingWorkdir': 'Working directory',
      'sessionBindingCreation': 'Creation record',
      'sessionLive': 'Live',
      'sessionOpen': 'Open',
      'newWorktreeConversation': 'New conversation',
      'worktreeConversationCreateFailed': 'Could not create a conversation: {reason}',
      'worktreeConversationArchived': 'Conversation archived; unarchive it in the session list to open it',
      'deleteWorktree': 'Delete worktree…',
      'deleteWorktreeTitle': 'Delete worktree',
      'deleteWorktreeLead': 'This permanently deletes the following worktree directory:',
      'deleteWorktreePath': 'Worktree path',
      'deleteWorktreeBranch': 'Branch',
      'deleteWorktreeRemove': 'Removed: ',
      'deleteWorktreeRemoveValue': 'The worktree directory and ignored files inside it',
      'deleteWorktreeKeep': 'Kept: ',
      'deleteWorktreeKeepValue': 'Branch {branch} and its commits',
      'deleteWorktreeIrreversible': 'This cannot be undone.',
      'deleteWorktreeCheck': 'I understand this removes the worktree and keeps the branch',
      'deleteWorktreeConfirm': 'Delete worktree',
      'worktreeDeleted': 'Deleted worktree: {name}',
      'deleteWorktreeWorkspaceNote': 'This worktree is a registered DSH workspace; its workspace registration is also removed.',
      'worktreeWorkspaceCleanupFailed': 'The worktree was deleted, but removing its DSH workspace registration failed: {reason}',
      'repositories': 'Repositories',
      'worktreeHere': 'This chat',
      'author': 'Author',
      'committer': 'Committer',
      'date': 'Date',
      'parents': 'Parents',
      'refs': 'Refs',
      'changedFiles': 'Changed files',
      'noFiles': 'No changed files',
      'diff': 'Diff',
      'selectFile': 'Select a file to see its diff',
      'selectCommit': 'Select a commit to see its details',
      'loadingDiff': 'Reading diff…',
      'diffEmpty': 'No diff to display',
      'diffTruncated': 'The diff is large and has been truncated.',
      'copyHash': 'Copy hash',
      'copied': 'Copied',
      'checkout': 'Checkout',
      'checkoutCommit': 'Checkout this commit (detached HEAD)',
      'checkoutRef': 'Checkout {name}',
      'createBranchHere': 'Create branch here…',
      'createBranchCheckoutHere': 'Create and checkout branch here…',
      'createBranch': 'Create and checkout branch',
      'checkoutAfterCreate': 'Checkout after creating',
      'branchName': 'Branch name',
      'branchNamePlaceholder': 'For example, feature/git-graph',
      'startPoint': 'Start point',
      'create': 'Create',
      'cancel': 'Cancel',
      'confirm': 'Confirm',
      'merge': 'Merge into current branch',
      'rebase': 'Rebase current branch onto this',
      'cherryPick': 'Cherry-pick this commit',
      'revert': 'Revert this commit',
      'reset': 'Reset current branch…',
      'resetSoft': 'Soft (keep index and working tree)',
      'resetMixed': 'Mixed (keep working tree)',
      'resetHard': 'Hard (discard working tree changes)',
      'resetTitle': 'Reset current branch',
      'resetBody': 'Move the current branch to {short}.',
      'resetHardWarning': 'A hard reset permanently discards uncommitted changes in the working tree and index.',
      'tag': 'Create tag…',
      'tagHere': 'Create a tag on this commit…',
      'tagName': 'Tag name',
      'tagMessage': 'Tag message (optional; creates an annotated tag)',
      'tagMessagePlaceholder': 'For example, v1.2.0',
      'deleteTag': 'Delete tag',
      'renameBranch': 'Rename branch…',
      'rename': 'Rename',
      'deleteBranch': 'Delete branch',
      'forceDelete': 'Force delete',
      'deleteBranchBody': 'Delete the local branch {name}? An unmerged branch needs a force delete.',
      'deleteTagBody': 'Delete the tag {name}?',
      'compare': 'Compare two commits',
      'compareHint': 'Ctrl / Cmd-click a second commit to compare',
      'compareTitle': 'Compare {from} with {to}',
      'compareEmpty': 'No differences between the two commits',
      'clearCompare': 'Clear comparison',
      'settings': 'Display settings',
      'showRemotes': 'Show remote branches',
      'showTags': 'Show tags',
      'compact': 'Compact rows',
      'relativeDates': 'Relative dates',
      'autoRefresh': 'Auto-refresh while open',
      'showGraph': 'Show commit lanes',
      'repo': 'Repository',
      'branch': 'Branch',
      'detached': 'Detached HEAD',
      'worktree': 'Worktree',
      'mainWorktree': 'main worktree',
      'linkedWorktree': 'linked worktree',
      'copyPath': 'Copy path',
      'worktreePath': 'Worktree path',
      'ahead': '{count} ahead',
      'behind': '{count} behind',
      'dirty': '{count} uncommitted changes',
      'clean': 'Working tree clean',
      'operation': 'Operation in progress: {name}',
      'mergeOp': 'merge',
      'rebaseOp': 'rebase',
      'cherryPickOp': 'cherry-pick',
      'revertOp': 'revert',
      'bisectOp': 'bisect',
      'sequencerOp': 'sequencer',
      'notRepoShort': 'Not a Git repository',
      'errorTitle': 'Git operation failed',
      'errorUnknown': 'An unknown error occurred.',
      'errorWorkspace': 'That path is not inside a registered workspace.',
      'errorGitMissing': 'Git was not found. Make sure git is installed and on PATH.',
      'errorNotRepo': 'This workspace is not a Git repository.',
      'errorInvalidRef': 'That branch or tag name is not valid.',
      'errorBadAction': 'Unknown Git action.',
      'errorBadPath': 'That file path is not valid.',
      'errorNotFound': 'The target no longer exists or was moved.',
      'errorDetached': 'Cannot run that action on a detached HEAD.',
      'errorGitFailed': 'Git failed: {message}',
      'hostRestart': 'The running DSH service has not loaded the new Git Graph API. Quit and restart DeepSeek Harness.',
      'errorSessionUnavailable': 'The DSH session service is not available.',
      'errorSessionCreate': 'DSH could not create a new session.',
      'errorSessionCwd': 'The session was created but could not be moved to that worktree.',
      'errorWorktreeMain': 'The main worktree cannot be deleted.',
      'errorWorktreeCurrent': 'The worktree this conversation is using cannot be deleted.',
      'errorWorktreeLocked': 'The worktree is locked; unlock it in Git first.',
      'errorWorktreeDetached': 'The worktree is detached; refusing to delete it to avoid losing commits.',
      'errorWorktreeUnmerged': 'The worktree branch is not fully merged into another local branch or its upstream branch; it cannot be deleted.',
      'errorWorktreeDirty': 'The worktree has uncommitted changes or untracked files; it cannot be deleted.',
      'actionDone': 'Done',
      'switched': 'Checked out {name}',
      'branchCreated': 'Created branch {name}',
      'branchCreatedCheckout': 'Created and checked out branch {name}',
      'branchDeleted': 'Deleted branch {name}',
      'branchRenamed': 'Renamed branch',
      'tagCreated': 'Created tag {name}',
      'tagDeleted': 'Deleted tag {name}',
      'merged': 'Merged {name}',
      'rebased': 'Rebased onto {name}',
      'cherryPicked': 'Cherry-picked {short}',
      'reverted': 'Reverted {short}',
      'resetDone': 'Reset to {short}',
      'fetched': 'Fetch complete',
      'pulled': 'Pull complete',
      'pushed': 'Push complete',
      'noOutput': 'The command completed successfully.',
      'confirmCheckoutTitle': 'Checkout commit',
      'confirmCheckoutBody': 'Checking out {short} enters a detached HEAD state. Create a branch afterwards to keep work.',
      'confirmMergeTitle': 'Merge',
      'confirmMergeBody': 'Merge {name} into the current branch?',
      'confirmRebaseTitle': 'Rebase',
      'confirmRebaseBody': 'Rebase the current branch onto {name}? This rewrites the current branch history.',
      'confirmCherryPickTitle': 'Cherry-pick commit',
      'confirmCherryPickBody': 'Cherry-pick {short} onto the current branch?',
      'confirmRevertTitle': 'Revert commit',
      'confirmRevertBody': 'Create a new commit that reverts {short}?',
      'danger': 'Dangerous action',
      'workingTree': 'Working tree',
      'staged': 'Staged',
      'unstaged': 'Unstaged',
      'untracked': 'Untracked',
      'conflicted': 'Conflicted',
      'modified': 'Modified',
      'added': 'Added',
      'deleted': 'Deleted',
      'renamed': 'Renamed',
      'fileCopied': 'Copied',
      'typeChanged': 'Type changed',
      'openOnRemote': 'Open on remote',
      'noRemote': 'No remote is configured',
      'fetchFirst': 'Fetch remote branches first',
      'searchShort': 'Search',
      'filteredBy': 'Filtered by {name}',
      'noChanges': 'No uncommitted changes',
      'linesAdded': '+{count}',
      'linesRemoved': '-{count}',
      'showMoreActions': 'More actions',
      'authorTime': 'Authored',
      'commitTime': 'Committed',
      'parent': 'Parent',
      'diffFor': 'Diff: {file}',
      'actionMenu': 'Actions',
      'copyRef': 'Copy ref name',
      'checkoutThis': 'Checkout',
      'viewDiff': 'View diff',
      'compareWith': 'Compare with selected commit',
      'selectForCompare': 'Select as comparison base',
      'tagExists': 'That tag name already exists.',
      'branchExists': 'That branch name already exists.',
      'noChangesToCommit': 'There are no changes to commit.',
      'operationBlocked': 'A Git operation is in progress. Finish or abort it first.',
      'noWorkspace': 'This session has no workspace yet',
      'resetHardCheck': 'I understand that uncommitted changes will be lost',
      'abort': 'Abort operation',
      'abortBody': 'Abort the Git operation in progress? Unfinished conflict resolution is discarded.',
      'aborted': 'Aborted the operation in progress',
      'scm': 'Source Control',
      'commitMessage': 'Message (Ctrl+Enter to commit)',
      'commitMessagePlaceholder': 'commit message',
      'commitEmpty': 'Enter a commit message',
      'stageAll': 'Stage all changes',
      'unstageAll': 'Unstage all changes',
      'stage': 'Stage this file',
      'unstage': 'Unstage this file',
      'discard': 'Discard changes in this file',
      'discardConfirmBody': 'Discard unstaged changes in {file}? This cannot be undone.',
      'stagedChanges': 'Staged Changes',
      'unstagedChanges': 'Changes',
      'committed': 'Committed',
      'noStaged': 'No staged changes',
      'noUnstaged': 'No unstaged changes',
      'collapse': 'Collapse',
      'expand': 'Expand',
      'collapseScm': 'Collapse Source Control',
      'expandScm': 'Expand Source Control',
      'resizeScm': 'Drag to resize Source Control',
      'aiAnalyze': 'AI Analyze',
      'aiAnalyzing': 'Analyzing…',
      'aiAnalyzeWorktree': 'Analyze uncommitted changes in {name}',
      'aiPrompt': 'Which features do these changes touch?',
      'aiAnalyzeHint': 'Use the current conversation model to analyze uncommitted changes (staged, unstaged, and untracked). Diffs are sent to the model, and files are not modified.',
      'aiNoChanges': 'There are no uncommitted changes to analyze.',
      'aiUnavailable': 'No AI model is available. Select a model first.',
      'aiTimeout': 'AI analysis timed out. Try again.',
      'aiFailed': 'AI analysis failed: {message}',
      'aiHostRestart': 'The running DSH service has not loaded the AI analysis endpoint. Fully quit and restart DeepSeek Harness.',
      'aiTitle': 'AI analysis',
      'aiSubtitle': '{count} files · {model}',
      'aiSummary': 'Summary',
      'aiFeatures': 'Affected features',
      'aiNoFeatures': 'Not enough evidence to map these changes to a specific feature.',
      'aiOtherChanges': 'Other changes',
      'aiLimits': 'Limits',
      'aiConfidence': 'Confidence',
      'aiConfidenceHigh': 'High',
      'aiConfidenceMedium': 'Medium',
      'aiConfidenceLow': 'Low',
      'aiReanalyze': 'Analyze again',
      'aiLoadingTitle': 'Analyzing uncommitted changes…',
      'aiLoadingBody': 'The AI is reading staged, unstaged, and untracked diffs and grouping them by feature.',
      'aiSnapshotNote': 'The analysis reflects the working tree when it started. AI can be wrong, so verify the evidence files; nothing is modified.',
      'aiUnstructured': 'The AI returned content that could not be parsed into the structured format.',
      'aiFileListTruncated': 'Too many changed files; only the first {count} files were listed.',
      'aiDiffsOmitted': '{count} files were provided by path only, without diff content.',
      'aiDiffTruncated': 'Some diffs were truncated, so the analysis may be incomplete.',
      'aiStale': 'The working tree changed after analysis started. This result may be stale; analyze again.',
      'aiViewFileHint': 'View the diff for {file}',
    }

    let localeService = null
    let uiWorkspaceService = null
    let workspacesService = null
    function activeLocale() {
      try {
        return String(localeService?.getLocale?.().active ?? 'zh')
      } catch {
        return 'zh'
      }
    }

    function translate(key, vars) {
      const dict = activeLocale().toLowerCase().startsWith('zh') ? ZH : EN
      const template = dict[key] ?? EN[key] ?? key
      if (vars === undefined) return template
      return template.replace(/\{(\w+)\}/g, (_match, name) => String(vars[name] ?? ''))
    }

    function useLocale() {
      const [, force] = useState(0)
      useEffect(() => {
        if (localeService === null) return undefined
        const unsubscribe = localeService.subscribe(() => {
          force((value) => value + 1)
        })
        return unsubscribe
      }, [])
      return translate
    }

    const NO_ARCHIVED_SESSIONS = []

    /** Archived session ids from the Workspace list snapshot, shared across rows. */
    function useArchivedSessionIds() {
      const subscribe = useCallback((listener) => {
        const list = workspacesService?.list
        return typeof list?.subscribe === 'function' ? list.subscribe(listener) : () => {}
      }, [])
      const getSnapshot = useCallback(() => {
        const archived = workspacesService?.list?.getSnapshot?.()?.archivedSessionIds
        return Array.isArray(archived) ? archived : NO_ARCHIVED_SESSIONS
      }, [])
      return useSyncExternalStore(subscribe, getSnapshot)
    }

    /**
     * Lucide icon geometry (v1.93.0, ISC). Each entry is a list of SVG tag and
     * attribute tuples copied from the official icon package, so the UI uses
     * the maintained icon set rather than hand-drawn paths.
     */
    const ICON_SHAPES = {
      git: [
        ['circle', { cx: 5, cy: 6, r: 3 }],
        ['path', { d: 'M5 9v6' }],
        ['circle', { cx: 5, cy: 18, r: 3 }],
        ['path', { d: 'M12 3v18' }],
        ['circle', { cx: 19, cy: 6, r: 3 }],
        ['path', { d: 'M16 15.7A9 9 0 0 0 19 9' }],
      ],
      branch: [
        ['path', { d: 'M15 6a9 9 0 0 0-9 9V3' }],
        ['circle', { cx: 18, cy: 6, r: 3 }],
        ['circle', { cx: 6, cy: 18, r: 3 }],
      ],
      branchPlus: [
        ['path', { d: 'M6 3v12' }],
        ['path', { d: 'M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6' }],
        ['path', { d: 'M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6' }],
        ['path', { d: 'M15 6a9 9 0 0 0-9 9' }],
        ['path', { d: 'M18 15v6' }],
        ['path', { d: 'M21 18h-6' }],
      ],
      tag: [
        ['path', { d: 'M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z' }],
        ['circle', { cx: 7.5, cy: 7.5, r: 0.5, fill: 'currentColor' }],
      ],
      tagPlus: [
        ['path', { d: 'M16 13h6' }],
        ['path', { d: 'm16.5 6.5-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l1.79-1.79' }],
        ['path', { d: 'M19 10v6' }],
        ['circle', { cx: 7.5, cy: 7.5, r: 0.5, fill: 'currentColor' }],
      ],
      remote: [
        ['path', { d: 'M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9' }],
      ],
      refresh: [
        ['path', { d: 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8' }],
        ['path', { d: 'M21 3v5h-5' }],
        ['path', { d: 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16' }],
        ['path', { d: 'M8 16H3v5' }],
      ],
      fetch: [
        ['path', { d: 'M12 21v-8' }],
        ['path', { d: 'M5 16.748A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742' }],
        ['path', { d: 'm9 18 3 3 3-3' }],
      ],
      pull: [
        ['path', { d: 'M12 17V3' }],
        ['path', { d: 'm6 11 6 6 6-6' }],
        ['path', { d: 'M19 21H5' }],
      ],
      push: [
        ['path', { d: 'm18 9-6-6-6 6' }],
        ['path', { d: 'M12 3v14' }],
        ['path', { d: 'M5 21h14' }],
      ],
      close: [
        ['path', { d: 'M18 6 6 18' }],
        ['path', { d: 'm6 6 12 12' }],
      ],
      search: [
        ['path', { d: 'm21 21-4.34-4.34' }],
        ['circle', { cx: 11, cy: 11, r: 8 }],
      ],
      chevron: [
        ['path', { d: 'm6 9 6 6 6-6' }],
      ],
      more: [
        ['circle', { cx: 12, cy: 12, r: 1 }],
        ['circle', { cx: 12, cy: 5, r: 1 }],
        ['circle', { cx: 12, cy: 19, r: 1 }],
      ],
      plus: [
        ['path', { d: 'M5 12h14' }],
        ['path', { d: 'M12 5v14' }],
      ],
      minus: [
        ['path', { d: 'M5 12h14' }],
      ],
      check: [
        ['path', { d: 'M20 6 9 17l-5-5' }],
      ],
      copy: [
        ['rect', { width: 14, height: 14, x: 8, y: 8, rx: 2, ry: 2 }],
        ['path', { d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' }],
      ],
      external: [
        ['path', { d: 'M15 3h6v6' }],
        ['path', { d: 'M10 14 21 3' }],
        ['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }],
      ],
      alert: [
        ['path', { d: 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3' }],
        ['path', { d: 'M12 9v4' }],
        ['path', { d: 'M12 17h.01' }],
      ],
      settings: [
        ['path', { d: 'M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915' }],
        ['circle', { cx: 12, cy: 12, r: 3 }],
      ],
      dot: [
        ['circle', { cx: 12, cy: 12, r: 10 }],
      ],
      diff: [
        ['circle', { cx: 18, cy: 18, r: 3 }],
        ['circle', { cx: 6, cy: 6, r: 3 }],
        ['path', { d: 'M13 6h3a2 2 0 0 1 2 2v7' }],
        ['path', { d: 'M11 18H8a2 2 0 0 1-2-2V9' }],
      ],
      merge: [
        ['circle', { cx: 18, cy: 18, r: 3 }],
        ['circle', { cx: 6, cy: 6, r: 3 }],
        ['path', { d: 'M6 21V9a9 9 0 0 0 9 9' }],
      ],
      rebase: [
        ['circle', { cx: 5, cy: 6, r: 3 }],
        ['path', { d: 'M5 9v12' }],
        ['circle', { cx: 19, cy: 18, r: 3 }],
        ['path', { d: 'm15 9-3-3 3-3' }],
        ['path', { d: 'M12 6h5a2 2 0 0 1 2 2v7' }],
      ],
      cherryPick: [
        ['circle', { cx: 12, cy: 12, r: 3 }],
        ['line', { x1: 3, x2: 9, y1: 12, y2: 12 }],
        ['line', { x1: 15, x2: 21, y1: 12, y2: 12 }],
      ],
      revert: [
        ['path', { d: 'M9 14 4 9l5-5' }],
        ['path', { d: 'M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11' }],
      ],
      trash: [
        ['path', { d: 'M3 6h18' }],
        ['path', { d: 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6' }],
        ['path', { d: 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' }],
        ['path', { d: 'M10 11v6' }],
        ['path', { d: 'M14 11v6' }],
      ],
      conversation: [
        ['path', { d: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' }],
      ],
    }

    function Icon({ name, size = 16, className }) {
      const shapes = ICON_SHAPES[name] ?? ICON_SHAPES.dot
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        className,
        'aria-hidden': true,
      }, shapes.map(([tag, attrs], index) => h(tag, { key: index, ...attrs })))
    }

    /** Filled worktree glyph shown on the entry button while the session is in a linked worktree. */
    function WorktreeIcon({ size = 16, className }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 1024 1024',
        fill: 'currentColor',
        className,
        'aria-hidden': true,
      },
      h('path', { d: 'M256 128a128 128 0 0 1 42.688 248.768V512a212.352 212.352 0 0 1 79.616-37.12l36.096 80.384a128 128 0 0 0-111.232 93.696 128 128 0 1 1-89.856-1.664V376.768A128 128 0 0 1 256 128z m0 597.376a42.688 42.688 0 1 0 0 85.312 42.688 42.688 0 0 0 0-85.312z m0-512a42.688 42.688 0 1 0 0 85.312 42.688 42.688 0 0 0 0-85.312zM703.68 128a128 128 0 0 1 35.52 249.792 213.376 213.376 0 0 1-128.576 160.64L575.36 460.672a128 128 0 0 0 77.184-85.632 128 128 0 0 1 51.2-247.04z m-4.032 85.312a42.688 42.688 0 1 0 0 85.376 42.688 42.688 0 0 0 0-85.376z' }),
      h('path', { d: 'M613.888 667.712h118.912l-61.568-61.568 60.352-60.352L896 710.272l-164.48 164.416-60.288-60.352 61.248-61.312H586.368a42.688 42.688 0 0 1-38.912-25.088l-99.2-219.712 77.76-35.136 87.872 194.624z' }))
    }

    /**
     * Branch-outline product glyph restored from the DSH 0.3 Session row
     * worktree mark (`branch-outline`, 16-unit grid, 1px stroke).
     */
    function BranchOutlineIcon({ size = 13, className }) {
      const strokeProps = { vectorEffect: 'non-scaling-stroke', stroke: 'currentColor' }
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 16 16',
        fill: 'none',
        strokeWidth: 1,
        className,
        'aria-hidden': true,
        focusable: 'false',
      },
      h('path', { ...strokeProps, d: 'M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564' }),
      h('path', { ...strokeProps, d: 'M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944' }),
      h('circle', { ...strokeProps, cx: 12.4502, cy: 3.3079, r: 1.56962 }),
      h('circle', { ...strokeProps, cx: 12.4502, cy: 12.6921, r: 1.56962 }))
    }

    // Supplied AI summary glyph (AI总结.svg, 1024 grid, filled paths).
    const AI_SUMMARY_PATHS = [
      'M725.76 9.344H185.770667q-61.994667 0-105.813334 43.818667T36.181333 158.976v706.048q0 61.994667 43.818667 105.813333t105.813333 43.818667h234.154667q17.237333 0 29.44-12.202667 12.202667-12.202667 12.202667-29.44 0-17.237333-12.202667-29.44-12.202667-12.202667-29.44-12.202666H185.813333q-66.346667 0-66.346666-66.346667V158.976q0-66.346667 66.346666-66.346667h539.904q66.346667 0 66.346667 66.346667v329.088q0 17.28 12.202667 29.44 12.202667 12.202667 29.44 12.202667 17.237333 0 29.44-12.16 12.202667-12.202667 12.202666-29.44V158.933333q0-61.994667-43.818666-105.813333T725.717333 9.344z m-37.290667 274.944q0 18.986667-13.44 32.426667-13.397333 13.397333-32.341333 13.397333H268.885333q-18.986667 0-32.426666-13.44-13.354667-13.397333-13.354667-32.384 0-18.944 13.397333-32.384 13.397333-13.397333 32.384-13.397333h373.76q18.986667 0 32.426667 13.397333 13.397333 13.44 13.397333 32.426667z m-207.658666 232.789333q0 18.944-13.397334 32.384-13.44 13.397333-32.426666 13.397334H268.928q-18.986667 0-32.384-13.397334-13.397333-13.44-13.397333-32.426666 0-18.944 13.397333-32.341334 13.397333-13.44 32.384-13.44h166.144q18.944 0 32.384 13.44 13.397333 13.397333 13.397333 32.384z',
      'M526.677333 1010.346667h85.973334l29.824-108.885334h136.96l29.866666 108.928h89.386667l-135.850667-424.746666h-100.309333l-135.850667 424.746666z m134.101334-174.805334l12.629333-46.421333c12.629333-44.16 24.661333-92.288 36.096-138.709333h2.304c12.629333 45.269333 24.064 94.549333 37.248 138.666666l12.629333 46.506667h-100.906666z m237.909333 174.848h84.821333v-424.746666h-84.821333v424.746666z',
    ]

    function AiSummaryIcon({ size = 16, className }) {
      return h('svg', {
        className: classNames('gg-ai-icon', className),
        width: size,
        height: size,
        viewBox: '0 0 1024 1024',
        fill: 'currentColor',
        'aria-hidden': true,
        focusable: 'false',
      }, AI_SUMMARY_PATHS.map((d, index) => h('path', { key: index, d })))
    }

    const LANE_COLORS = ['#3b82f6', '#f59e0b', '#22c55e', '#a855f7', '#ec4899', '#06b6d4', '#eab308', '#ef4444']
    const REF_COLORS = ['#2563eb', '#c026d3', '#15803d', '#b45309', '#7c3aed', '#0e7490', '#dc2626', '#be185d']

    function refColor(ref) {
      if (ref?.type === 'tag') return '#b45309'
      if (ref?.type === 'remote') return '#64748b'
      if (ref?.type === 'head') return '#15803d'
      const name = String(ref?.name ?? '')
      let hash = 0
      for (let index = 0; index < name.length; index += 1) {
        hash = (hash * 31 + name.charCodeAt(index)) >>> 0
      }
      return REF_COLORS[hash % REF_COLORS.length]
    }

    // Branch and tag glyphs from the supplied branch.svg / tag_line.svg.
    // Both are filled paths on a 1024 grid and inherit the ref chip color.
    const REF_ICON_PATHS = {
      branch: 'M725.333333 85.333333c-70.4 0-128 57.6-128 128 0 55.466667 34.133333 102.4 83.2 119.466667-4.266667 19.2-19.2 38.4-44.8 59.733333-34.133333 25.6-78.933333 49.066667-130.133333 72.533334-10.666667 4.266667-21.333333 10.666667-34.133333 14.933333-38.4 17.066667-76.8 34.133333-108.8 51.2v-198.4c49.066667-17.066667 85.333333-64 85.333333-121.6 0-70.4-57.6-128-128-128s-128 57.6-128 128c0 55.466667 36.266667 102.4 85.333333 121.6v356.266667c-49.066667 17.066667-85.333333 64-85.333333 121.6 0 70.4 57.6 128 128 128s128-57.6 128-128c0-55.466667-36.266667-102.4-85.333333-121.6V640s2.133333-4.266667 6.4-8.533333c6.4-6.4 19.2-14.933333 36.266666-25.6 27.733333-14.933333 59.733333-29.866667 98.133334-46.933334 12.8-4.266667 23.466667-10.666667 38.4-17.066666 51.2-23.466667 106.666667-49.066667 147.2-83.2 38.4-29.866667 74.666667-72.533333 78.933333-125.866667 49.066667-17.066667 85.333333-64 85.333333-121.6C853.333333 142.933333 795.733333 85.333333 725.333333 85.333333zM320 853.333333c-23.466667 0-42.666667-19.2-42.666667-42.666666s19.2-42.666667 42.666667-42.666667 42.666667 19.2 42.666667 42.666667-19.2 42.666667-42.666667 42.666666z m0-597.333333c-23.466667 0-42.666667-19.2-42.666667-42.666667s19.2-42.666667 42.666667-42.666666 42.666667 19.2 42.666667 42.666666-19.2 42.666667-42.666667 42.666667z m405.333333 0c-23.466667 0-42.666667-19.2-42.666666-42.666667s19.2-42.666667 42.666666-42.666666 42.666667 19.2 42.666667 42.666666-19.2 42.666667-42.666667 42.666667z',
      tagLine: 'M452.693333 85.333333a130.56 130.56 0 0 1 98.133334 31.786667l6.613333 5.973333 342.826667 343.466667a131.2 131.2 0 0 1 5.76 179.413333l-5.76 6.4L652.373333 900.266667a131.413333 131.413333 0 0 1-179.626666 5.76l-6.186667-5.76L123.733333 557.44A131.413333 131.413333 0 0 1 85.333333 461.653333v-8.96l21.333334-227.2A131.413333 131.413333 0 0 1 217.6 106.666667h7.893333z m13.013334 85.333334h-5.546667L231.466667 192A44.16 44.16 0 0 0 192 226.346667v5.12L170.666667 460.16A43.733333 43.733333 0 0 0 179.84 490.666667l3.84 4.053333L528.64 840.533333a44.16 44.16 0 0 0 58.24 3.626667l4.053333-3.626667 249.386667-249.6a43.946667 43.946667 0 0 0 3.84-57.6l-3.84-4.053333L495.36 183.466667a44.373333 44.373333 0 0 0-29.653333-12.8z m-151.68 143.36a128 128 0 1 1 0 181.12 128 128 0 0 1 0-181.12z m120.746666 60.373333a42.666667 42.666667 0 1 0 0 60.373333 42.666667 42.666667 0 0 0 0-60.373333z',
    }

    function RefIcon({ kind, className }) {
      const path = REF_ICON_PATHS[kind] ?? REF_ICON_PATHS.branch
      return h('svg', {
        className: classNames('gg-ref-chip-icon', className),
        viewBox: '0 0 1024 1024',
        width: 11,
        height: 11,
        fill: 'currentColor',
        'aria-hidden': true,
        focusable: 'false',
      }, h('path', { d: path }))
    }

    /**
     * Single-ref display name. A remote-tracking ref keeps Git's
     * `remote/branch` spelling; same-tip local/remote pairs are merged into
     * one chip by `groupRefChips` instead of using the old `origin|master`
     * label.
     */
    function displayRefName(ref) {
      if (ref === null || ref === undefined) return ''
      return ref.shortName ?? ref.name ?? ''
    }

    function remoteRefParts(ref) {
      const name = String(ref?.shortName ?? ref?.name ?? '')
      const slash = name.indexOf('/')
      if (slash <= 0 || slash === name.length - 1) return null
      return { remoteName: name.slice(0, slash), branchName: name.slice(slash + 1) }
    }

    /**
     * Merge a local branch and every same-named remote-tracking branch that
     * points at the same commit into one display chip (`master | origin`).
     * A diverged remote or one without its local branch stays separate.
     */
    function groupRefChips(refs) {
      const attached = new Set()
      const remotesByLocal = new Map()
      refs.forEach((ref, index) => {
        if (ref?.type !== 'remote') return
        const parts = remoteRefParts(ref)
        if (parts === null) return
        const localIndex = refs.findIndex((item) =>
          item?.type === 'local'
          && (item.shortName ?? item.name) === parts.branchName
          && typeof item.oid === 'string' && item.oid !== ''
          && item.oid === ref.oid)
        if (localIndex === -1) return
        if (!remotesByLocal.has(localIndex)) remotesByLocal.set(localIndex, [])
        remotesByLocal.get(localIndex).push({ ref, remoteName: parts.remoteName })
        attached.add(index)
      })
      const chips = []
      refs.forEach((ref, index) => {
        if (attached.has(index)) return
        const remotes = remotesByLocal.get(index)
        chips.push(remotes === undefined ? { ref } : { ref, remotes })
      })
      return chips
    }

    function formatDate(seconds, relative) {
      if (!Number.isFinite(seconds) || seconds <= 0) return ''
      const date = new Date(seconds * 1000)
      if (!relative) {
        const pad = (value) => String(value).padStart(2, '0')
        return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
      }
      const diff = Date.now() - date.getTime()
      const minutes = Math.floor(diff / 60_000)
      if (minutes < 1) return activeLocale().startsWith('zh') ? '刚刚' : 'just now'
      if (minutes < 60) return activeLocale().startsWith('zh') ? `${minutes} 分钟前` : `${minutes}m ago`
      const hours = Math.floor(minutes / 60)
      if (hours < 24) return activeLocale().startsWith('zh') ? `${hours} 小时前` : `${hours}h ago`
      const days = Math.floor(hours / 24)
      if (days < 30) return activeLocale().startsWith('zh') ? `${days} 天前` : `${days}d ago`
      return formatDate(seconds, false)
    }

    function formatSessionCreatedAt(value) {
      if (!Number.isFinite(value) || value <= 0) return ''
      const seconds = value > 100_000_000_000 ? value / 1000 : value
      return formatDate(seconds, false)
    }

    function classNames(...values) {
      return values.filter(Boolean).join(' ')
    }

    const FUZZY_BOUNDARY = /[\s/_.|-]/
    const COMMIT_OID_RE = /^[a-f0-9]{40}(?:[a-f0-9]{24})?$/

    /**
     * Case-insensitive fuzzy match used by the branch combobox. Contiguous
     * matches rank above subsequence matches, and word-boundary hits get a
     * boost. Returns `{ score, indices }` in the original text, or null.
     */
    function fuzzyMatch(query, text) {
      const needle = String(query ?? '').trim().toLowerCase()
      if (needle === '') return { score: 0, indices: [] }
      const raw = String(text ?? '')
      const haystack = raw.toLowerCase()
      if (haystack === '') return null
      const direct = haystack.indexOf(needle)
      if (direct !== -1) {
        const indices = Array.from({ length: needle.length }, (_, index) => direct + index)
        if (direct === 0) {
          return { score: 3000 - Math.min(haystack.length, 120), indices }
        }
        const boundary = FUZZY_BOUNDARY.test(haystack[direct - 1])
        return {
          score: (boundary ? 2200 : 1800) - Math.min(direct, 100) * 3 - Math.min(haystack.length, 120),
          indices,
        }
      }
      let score = 0
      let from = 0
      let previous = -1
      const indices = []
      for (let index = 0; index < needle.length; index += 1) {
        const position = haystack.indexOf(needle[index], from)
        if (position === -1) return null
        const gap = previous === -1 ? position : position - previous - 1
        const boundary = position === 0 || FUZZY_BOUNDARY.test(haystack[position - 1])
        score += 40 + (boundary ? 28 : 0) - Math.min(gap, 16) * 3
        indices.push(position)
        previous = position
        from = position + 1
      }
      return {
        score: 500 + score - Math.min(haystack.length, 120) * 0.5,
        indices,
      }
    }

    function diffHeaderPath(raw) {
      let value = String(raw ?? '').replace(/\r$/, '')
      if (value === '/dev/null' || value === '') return null
      if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
        try {
          value = JSON.parse(value)
        } catch {
          value = value.slice(1, -1)
        }
      }
      if (value.startsWith('a/') || value.startsWith('b/')) value = value.slice(2)
      return value
    }

    /**
     * Count added and removed lines per file in a unified diff. Hunk lines are
     * only counted after a `@@` header so `---` / `+++` content cannot be
     * mistaken for file headers.
     */
    function parseDiffStats(text) {
      const stats = {}
      if (typeof text !== 'string' || text === '') return stats
      let current = null
      let inHunk = false
      for (const raw of text.split('\n')) {
        const line = raw.endsWith('\r') ? raw.slice(0, -1) : raw
        if (line.startsWith('diff --git ')) {
          current = null
          inHunk = false
          continue
        }
        if (!inHunk) {
          if (line.startsWith('--- ')) {
            const oldPath = diffHeaderPath(line.slice(4))
            if (oldPath !== null) {
              if (stats[oldPath] === undefined) stats[oldPath] = { additions: 0, deletions: 0 }
              current = oldPath
            }
            continue
          }
          if (line.startsWith('+++ ')) {
            const newPath = diffHeaderPath(line.slice(4))
            if (newPath !== null) {
              if (stats[newPath] === undefined) stats[newPath] = { additions: 0, deletions: 0 }
              current = newPath
            }
            continue
          }
          if (line.startsWith('@@')) inHunk = true
          continue
        }
        if (line.startsWith('@@') || current === null) continue
        if (line.startsWith('+')) stats[current].additions += 1
        else if (line.startsWith('-')) stats[current].deletions += 1
      }
      return stats
    }

    function countDiffStats(text) {
      if (typeof text !== 'string' || text === '') return { additions: 0, deletions: 0 }
      let additions = 0
      let deletions = 0
      let inHunk = false
      for (const raw of text.split('\n')) {
        const line = raw.endsWith('\r') ? raw.slice(0, -1) : raw
        if (line.startsWith('diff --git ')) {
          inHunk = false
          continue
        }
        if (!inHunk) {
          if (line.startsWith('@@')) inHunk = true
          continue
        }
        if (line.startsWith('@@')) continue
        if (line.startsWith('+')) additions += 1
        else if (line.startsWith('-')) deletions += 1
      }
      return { additions, deletions }
    }

    function readSettings() {
      try {
        const raw = window.localStorage.getItem(STORE_KEY)
        if (!raw) return {}
        const parsed = JSON.parse(raw)
        return typeof parsed === 'object' && parsed !== null ? parsed : {}
      } catch {
        return {}
      }
    }

    function writeSettings(settings) {
      try {
        window.localStorage.setItem(STORE_KEY, JSON.stringify(settings))
      } catch {
        // A storage-denied browser keeps the in-memory settings only.
      }
    }

    const SCM_MIN_WIDTH = 200
    const SCM_MAX_WIDTH = 480
    const SCM_DEFAULT_WIDTH = 300

    function scmWidthLimit(viewportWidth) {
      const viewport = Number.isFinite(viewportWidth) && viewportWidth > 0 ? viewportWidth : 1440
      const dialogWidth = viewport <= 920 ? viewport : Math.min(1540, viewport * 0.96)
      return Math.max(SCM_MIN_WIDTH, Math.min(SCM_MAX_WIDTH, Math.floor(dialogWidth * 0.45)))
    }

    /** Clamp the resizable Source Control column so the graph keeps usable width. */
    function clampScmWidth(width, viewportWidth) {
      const maxWidth = scmWidthLimit(viewportWidth)
      const numeric = Number.isFinite(Number(width)) ? Number(width) : SCM_DEFAULT_WIDTH
      return Math.max(SCM_MIN_WIDTH, Math.min(maxWidth, Math.round(numeric)))
    }

    class ApiError extends Error {
      constructor(code, message) {
        super(message)
        this.code = code
      }
    }

    async function call(action, payload = {}, options = {}) {
      let response
      try {
        response = await fetch(API, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ ...payload, action }),
          signal: options.signal,
        })
      } catch {
        if (options.signal?.aborted) throw new ApiError('aborted', 'Aborted')
        throw new ApiError('transport', translate('errorUnknown'))
      }
      let envelope
      try {
        envelope = await response.json()
      } catch {
        throw new ApiError('transport', translate('errorUnknown'))
      }
      if (typeof envelope !== 'object' || envelope === null) {
        throw new ApiError('transport', translate('errorUnknown'))
      }
      if (envelope.ok === true) return envelope.value
      const error = envelope.error ?? {}
      throw new ApiError(String(error.code ?? 'internal'), String(error.message ?? translate('errorUnknown')))
    }

    /**
     * Assign one lane per commit over a topologically ordered list. The result
     * keeps the entering and leaving lane arrays so the renderer can draw
     * straight lines and merge joins without any DOM measurement.
     */
    function computeLanes(commits) {
      const lanes = []
      const rows = []
      let maxLanes = 1

      for (const commit of commits) {
        let nodeLane = lanes.indexOf(commit.oid)
        if (nodeLane === -1) {
          const free = lanes.indexOf(null)
          if (free >= 0) {
            nodeLane = free
          } else {
            nodeLane = lanes.length
            lanes.push(null)
          }
        }

        // Snapshot the lanes before the node is written. A branch tip that
        // starts on a brand-new lane has no child edge above it, so its lane
        // enters the row empty and the node is the top endpoint of the line.
        const before = lanes.slice()
        lanes[nodeLane] = commit.oid
        const joins = []
        for (let i = 0; i < before.length; i += 1) {
          if (before[i] === commit.oid && i !== nodeLane) joins.push(i)
        }
        const joinSet = new Set(joins)

        for (let i = 0; i < lanes.length; i += 1) {
          if (lanes[i] === commit.oid) lanes[i] = null
        }

        const parentLanes = []
        for (let index = 0; index < commit.parents.length; index += 1) {
          const parent = commit.parents[index]
          let lane
          if (index === 0) {
            // The first parent continues the node's lane. Keeping every other
            // child edge in its own lane until the parent row is what makes a
            // branch point a real node intersection instead of an early join.
            lane = nodeLane
            lanes[lane] = parent
          } else {
            // Reuse a lane that already carries this parent (typically the
            // branch lane created by an earlier child) so the edge runs
            // vertically all the way into the parent node instead of adding
            // a new lane per edge.
            lane = lanes.indexOf(parent)
            if (lane === -1) {
              for (let i = 0; i < lanes.length; i += 1) {
                if (lanes[i] === null && !joinSet.has(i)) {
                  lane = i
                  break
                }
              }
            }
            if (lane === -1) {
              lane = lanes.length
              lanes.push(parent)
            } else {
              lanes[lane] = parent
            }
          }
          parentLanes.push(lane)
        }

        while (lanes.length > 0 && lanes[lanes.length - 1] === null) lanes.pop()
        maxLanes = Math.max(maxLanes, before.length, lanes.length, nodeLane + 1)
        rows.push({
          commit,
          nodeLane,
          before,
          after: lanes.slice(),
          joins,
          parentLanes,
        })
      }

      return { rows, laneCount: maxLanes }
    }

    function laneColor(lane) {
      return LANE_COLORS[Math.abs(lane) % LANE_COLORS.length]
    }

    function assignWorktreeLanes(row, count) {
      const lanes = []
      let candidate = row.nodeLane
      while (lanes.length < count) {
        // Existing commit edges pass through the worktree rows on their own lanes.
        if (row.before[candidate] == null) lanes.push(candidate)
        candidate += 1
      }
      return lanes
    }

    function workingEdge(lane, path) {
      return h('path', {
        key: `worktree-edge-${lane}`,
        className: 'gg-working-link',
        style: { '--gg-working-edge': laneColor(lane) },
        d: path,
      })
    }

    function GraphLanes({ row, height, laneCount, show, worktreeLanes }) {
      if (!show) {
        return h('span', { className: 'gg-lane-placeholder' })
      }
      const width = Math.max(1, laneCount) * 16 + 10
      const nodeX = 8 + row.nodeLane * 16
      const mid = height / 2
      const shape = []

      // Lane-crossing edges use a one-row cubic Bézier with vertical tangents
      // at both ends (same technique as VS Code Git Graph / Theia SCM graph):
      // straight vertical runs between rows, curved only when changing lanes.
      const curve = (x0, x1, y0, y1) => {
        const cy0 = y0 + (y1 - y0) * 0.5
        const cy1 = y1 - (y1 - y0) * 0.5
        return `M ${x0} ${y0} C ${x0} ${cy0}, ${x1} ${cy1}, ${x1} ${y1}`
      }

      // Keep solid history edges legible where a worktree edge crosses them.
      for (const lane of worktreeLanes) {
        const x = 8 + lane * 16
        shape.push(workingEdge(lane, x === nodeX ? `M ${x} 0 V ${mid}` : curve(x, nodeX, 0, mid)))
      }

      for (let i = 0; i < row.before.length; i += 1) {
        const oid = row.before[i]
        if (oid === null) continue
        const x = 8 + i * 16
        if (oid === row.commit.oid) {
          if (i === row.nodeLane) {
            // Incoming edge from the child row above: keep the vertical
            // segment all the way down to the node so adjacent rows meet
            // exactly at their boundary.
            shape.push(h('path', {
              key: `incoming-${i}`,
              d: `M ${x} 0 L ${x} ${mid}`,
              stroke: laneColor(i),
            }))
          } else {
            // A second lane pointing at the same commit joins this node with
            // vertical tangents at both ends, avoiding an abrupt elbow.
            shape.push(h('path', {
              key: `join-${i}`,
              d: curve(x, nodeX, 0, mid),
              stroke: laneColor(i),
            }))
          }
        } else if (row.after[i] === oid) {
          shape.push(h('path', { key: `pass-${i}`, d: `M ${x} 0 L ${x} ${height}`, stroke: laneColor(i) }))
        } else {
          shape.push(h('path', { key: `end-${i}`, d: `M ${x} 0 L ${x} ${mid}`, stroke: laneColor(i) }))
        }
      }

      for (const lane of row.parentLanes) {
        const x = 8 + lane * 16
        shape.push(h('path', {
          key: `parent-${lane}`,
          d: lane === row.nodeLane
            ? `M ${nodeX} ${mid} L ${x} ${height}`
            : curve(nodeX, x, mid, height),
          stroke: laneColor(lane),
        }))
      }

      if (row.parentLanes.length === 0) {
        shape.push(h('circle', {
          key: 'tip',
          cx: nodeX,
          cy: mid,
          r: 4.6,
          fill: 'var(--dsw-alias-bg-base)',
          stroke: laneColor(row.nodeLane),
          strokeWidth: 2,
        }))
      } else {
        shape.push(h('circle', {
          key: 'node',
          cx: nodeX,
          cy: mid,
          r: 5.2,
          fill: laneColor(row.nodeLane),
          stroke: 'var(--dsw-alias-bg-base)',
          strokeWidth: 1.5,
        }))
      }

      return h('svg', {
        className: 'gg-lane-svg',
        width,
        height,
        viewBox: `0 0 ${width} ${height}`,
        'aria-hidden': true,
      }, shape)
    }

    function WorkingLane({ row, activeLanes, laneCount, height, show }) {
      if (!show) {
        return h('span', { className: 'gg-lane-placeholder' })
      }
      const width = Math.max(1, laneCount) * 16 + 10
      const lane = activeLanes.at(-1)
      const x = 8 + (lane ?? 0) * 16
      const mid = height / 2
      const shape = (row?.before ?? []).flatMap((oid, index) => {
        if (oid === null) return []
        const laneX = 8 + index * 16
        return [h('path', { key: `pass-${index}`, d: `M ${laneX} 0 V ${height}`, stroke: laneColor(index) })]
      })
      for (const active of activeLanes) {
        const laneX = 8 + active * 16
        shape.push(workingEdge(active, `M ${laneX} ${active === lane ? mid : 0} V ${height}`))
      }
      shape.push(h('circle', {
        key: 'working-node',
        cx: x,
        cy: mid,
        r: 5.2,
        fill: 'var(--dsw-alias-bg-base)',
        stroke: lane === undefined ? 'var(--dsw-alias-state-warn-primary)' : laneColor(lane),
        strokeWidth: 1.6,
        strokeDasharray: '2.4 2.4',
      }))
      return h('svg', {
        className: 'gg-lane-svg gg-working-lane',
        width,
        height,
        viewBox: `0 0 ${width} ${height}`,
        'aria-hidden': true,
      }, shape)
    }

    const CSS = `
      @property --gg-beam-angle {
        syntax: "<angle>";
        initial-value: 0deg;
        inherits: false;
      }
      .gg-root { color: var(--dsw-alias-label-primary); font: inherit; }
      .gg-icon-button {
        width: 28px; height: 28px; padding: 0; border: 0; border-radius: 8px;
        display: inline-flex; align-items: center; justify-content: center;
        background: transparent; color: var(--dsw-alias-label-secondary);
        cursor: pointer; flex: none; position: relative; appearance: none;
      }
      .gg-icon-button:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .gg-icon-button:disabled { opacity: 0.45; cursor: default; background: transparent; }
      .gg-icon-button:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .gg-icon-button[data-active="true"] { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .gg-icon-button.gg-entry[data-worktree="true"],
      .gg-icon-button.gg-entry[data-worktree="true"]:hover,
      .gg-icon-button.gg-entry[data-worktree="true"][data-active="true"] { color: #3b82f6; }
      .gg-icon-button .gg-dirty-dot {
        position: absolute; top: 3px; right: 3px; width: 6px; height: 6px; border-radius: 50%;
        background: var(--dsw-alias-state-warn-primary); box-shadow: 0 0 0 1.5px var(--dsw-alias-bg-layer-1);
      }
      .gg-entry { display: inline-flex; align-items: center; gap: 3px; min-width: 0; width: auto; padding: 0 6px; }
      .gg-entry.gg-icon-button { width: auto; }
      .gg-entry-info { display: inline-flex; align-items: center; gap: 3px; min-width: 0; font-size: 11.5px; }
      .gg-entry-icon {
        position: relative; display: inline-flex; align-items: center; justify-content: center;
      }
      .gg-entry-branch {
        display: inline-flex; align-items: center; gap: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        color: var(--dsw-alias-label-secondary);
      }
      .gg-worktree-popover {
        display: none;
        position: absolute; top: calc(100% + 6px); left: 0; z-index: 1100;
        width: max-content; max-width: min(460px, 80vw); padding: 8px 9px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28); font-size: 11.5px; font-weight: 400;
      }
      .gg-worktree-popover-label {
        font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em;
        color: var(--dsw-alias-label-secondary); margin-bottom: 4px;
      }
      .gg-worktree-popover-row { display: flex; align-items: center; gap: 6px; }
      .gg-worktree-path {
        flex: 1; min-width: 0; max-width: 360px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px;
        user-select: all;
      }
      .gg-worktree-copy {
        height: 22px; padding: 0 6px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 5px;
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-secondary);
        font: inherit; font-size: 10.5px; cursor: pointer; flex: none;
      }
      .gg-worktree-copy:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .gg-worktree-copy:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); }
      .gg-entry-icon:hover .gg-worktree-popover,
      .gg-entry-icon:focus-within .gg-worktree-popover { display: block; }
      .gg-backdrop {
        position: fixed; inset: 0; z-index: 1000; display: flex; align-items: center; justify-content: center;
        padding: 28px; background: rgba(10, 14, 22, 0.38); backdrop-filter: blur(3px);
        overscroll-behavior: contain;
      }
      .gg-dialog {
        position: relative;
        width: min(1540px, 96vw); height: min(960px, 94vh); min-height: 440px;
        display: flex; flex-direction: column; overflow: hidden;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 16px;
        background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
        box-shadow: 0 32px 96px rgba(0, 0, 0, 0.42); outline: none; overscroll-behavior: contain;
      }
      .gg-header {
        display: flex; align-items: center; gap: 10px; min-height: 38px; padding: 0 18px 4px;
        flex: none;
      }
      .gg-title-icon {
        width: 26px; height: 26px; border-radius: 8px; display: flex; align-items: center; justify-content: center;
        color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        flex: none;
      }
      .gg-title-block { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }
      .gg-title { font-size: 14px; font-weight: 650; letter-spacing: -0.015em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: none; }
      .gg-repo-meta {
        display: flex; align-items: center; gap: 6px; min-width: 0; white-space: nowrap; flex: 1;
        color: var(--dsw-alias-label-secondary); font-size: 11px;
        padding-left: 10px; border-left: 1px solid var(--dsw-alias-border-l1);
      }
      .gg-repo-path-wrap { display: inline-flex; align-items: center; gap: 4px; min-width: 0; max-width: 100%; }
      .gg-repo-path { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
      .gg-repo-copy {
        display: inline-flex; align-items: center; justify-content: center; flex: none;
        width: 20px; height: 20px; padding: 0; border: 0; border-radius: 5px;
        background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer;
        opacity: 0; pointer-events: none;
        transition: opacity 0.12s ease, background 0.12s ease, color 0.12s ease;
      }
      .gg-repo-path-wrap:hover .gg-repo-copy,
      .gg-repo-path-wrap:focus-within .gg-repo-copy { opacity: 1; pointer-events: auto; }
      .gg-repo-copy:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .gg-repo-copy:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .gg-toolbar {
        display: flex; align-items: center; gap: 10px; padding: 8px 14px; flex: none;
        border-bottom: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1);
        flex-wrap: wrap;
      }
      .gg-branch-picker { display: inline-flex; align-items: center; gap: 7px; min-width: 0; font-size: 12px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
      .gg-branch-picker-label { color: var(--dsw-alias-label-primary); font-weight: 600; }
      .gg-select-wrap { position: relative; display: inline-flex; align-items: center; min-width: 0; }
      .gg-select {
        height: 30px; min-width: 148px; max-width: 240px; padding: 0 27px 0 9px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 12px; cursor: pointer; appearance: none; outline: 0;
      }
      .gg-select:hover { border-color: var(--dsw-alias-border-l2); }
      .gg-select:focus-visible { border-color: var(--dsw-alias-brand-primary); outline: 1px solid var(--dsw-alias-brand-primary); }
      .gg-select-caret { position: absolute; right: 8px; color: var(--dsw-alias-label-secondary); pointer-events: none; }
      .gg-combo { position: relative; display: inline-flex; align-items: center; min-width: 0; }
      .gg-combo-input { width: 214px; cursor: text; text-overflow: ellipsis; }
      .gg-combo-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.85; }
      .gg-combo-popover {
        position: absolute; top: calc(100% + 5px); left: 0; z-index: 40;
        --gg-kind-local: var(--dsw-alias-brand-primary, #2563eb);
        --gg-kind-remote: #64748b;
        --gg-kind-tag: var(--dsw-alias-state-warn-primary, #b45309);
        --gg-kind-head: #15803d;
        --gg-kind-commit: #7c3aed;
        --gg-kind-all: var(--dsw-alias-label-secondary);
        display: flex; flex-direction: column;
        width: min(464px, calc(100vw - 100px)); min-width: 100%; max-width: 480px;
        max-height: 336px; overflow: hidden; overscroll-behavior: contain;
        padding: 0; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
      }
      .gg-combo-body { display: flex; flex: 1 1 auto; min-height: 0; overflow: hidden; }
      .gg-branch-menu-item[data-kind="all"], .gg-combo-option[data-kind="all"], .gg-combo-group[data-kind="all"] { --gg-kind-color: var(--gg-kind-all); }
      .gg-branch-menu-item[data-kind="local"], .gg-combo-option[data-kind="local"], .gg-combo-group[data-kind="local"] { --gg-kind-color: var(--gg-kind-local); }
      .gg-branch-menu-item[data-kind="remote"], .gg-combo-option[data-kind="remote"], .gg-combo-group[data-kind="remote"] { --gg-kind-color: var(--gg-kind-remote); }
      .gg-branch-menu-item[data-kind="tag"], .gg-combo-option[data-kind="tag"], .gg-combo-group[data-kind="tag"] { --gg-kind-color: var(--gg-kind-tag); }
      .gg-branch-menu-item[data-kind="head"], .gg-combo-option[data-kind="head"], .gg-combo-group[data-kind="head"] { --gg-kind-color: var(--gg-kind-head); }
      .gg-branch-menu-item[data-kind="commit"], .gg-combo-option[data-kind="commit"], .gg-combo-group[data-kind="commit"] { --gg-kind-color: var(--gg-kind-commit); }
      .gg-branch-menu-nav {
        flex: none; width: 144px; box-sizing: border-box; padding: 5px;
        display: flex; flex-direction: column; gap: 2px; overflow-y: auto;
        border-right: 1px solid var(--dsw-alias-border-l1);
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 60%, var(--dsw-alias-bg-layer-1));
      }
      .gg-branch-menu-item {
        display: flex; align-items: center; box-sizing: border-box; gap: 6px; width: 100%; min-height: 28px; padding: 3px 6px;
        border: 0; border-radius: 7px; background: transparent; color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 12px; line-height: 1.3; text-align: left; cursor: pointer; white-space: nowrap;
      }
      .gg-branch-menu-icon {
        display: inline-flex; align-items: center; justify-content: center; flex: none;
        width: 20px; height: 20px; border-radius: 6px;
        color: var(--gg-kind-color, var(--dsw-alias-label-secondary));
        background: color-mix(in srgb, var(--gg-kind-color, var(--dsw-alias-label-secondary)) 13%, transparent);
      }
      .gg-branch-menu-item:hover {
        background: color-mix(in srgb, var(--gg-kind-color, var(--dsw-alias-label-secondary)) 9%, var(--dsw-alias-bg-layer-2));
      }
      .gg-branch-menu-item[data-active="true"] {
        background: color-mix(in srgb, var(--gg-kind-color, var(--dsw-alias-label-secondary)) 14%, transparent);
        color: var(--dsw-alias-label-primary); font-weight: 600;
        box-shadow: inset 2px 0 0 var(--gg-kind-color, var(--dsw-alias-label-secondary));
      }
      .gg-branch-menu-item:disabled { opacity: 0.4; cursor: default; background: transparent; }
      .gg-branch-menu-item:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .gg-branch-menu-item-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
      .gg-branch-menu-count {
        flex: none; box-sizing: border-box; min-width: 18px; padding: 1px 5px; border-radius: 999px;
        font-size: 10px; line-height: 15px; font-weight: 600; font-variant-numeric: tabular-nums; text-align: center;
        color: var(--dsw-alias-label-secondary);
        background: color-mix(in srgb, var(--dsw-alias-label-secondary) 10%, transparent);
      }
      .gg-branch-menu-item[data-active="true"] .gg-branch-menu-count {
        color: var(--gg-kind-color, var(--dsw-alias-label-secondary));
        background: color-mix(in srgb, var(--gg-kind-color, var(--dsw-alias-label-secondary)) 16%, transparent);
      }
      .gg-combo-list {
        flex: 1 1 auto; min-width: 0; overflow-y: auto; overscroll-behavior: contain;
        padding: 5px;
      }
      .gg-combo-group {
        display: flex; align-items: center; gap: 6px;
        padding: 8px 7px 3px; font-size: 10px; font-weight: 650; letter-spacing: 0.05em;
        text-transform: uppercase; user-select: none;
        color: var(--gg-kind-color, var(--dsw-alias-label-secondary));
      }
      .gg-combo-group:first-child { padding-top: 3px; }
      .gg-combo-group-icon { display: inline-flex; flex: none; }
      .gg-combo-group-label { flex: none; }
      .gg-combo-group-count { flex: none; font-size: 9.5px; font-weight: 600; letter-spacing: 0; opacity: 0.8; }
      .gg-combo-group::after {
        content: ""; flex: 1 1 auto; height: 1px;
        background: color-mix(in srgb, var(--gg-kind-color, var(--dsw-alias-label-secondary)) 24%, transparent);
      }
      .gg-combo-option {
        display: flex; align-items: center; box-sizing: border-box; gap: 7px; min-height: 28px; padding: 3px 7px;
        border-radius: 7px; cursor: pointer; font-size: 12px; line-height: 1.3;
        color: var(--dsw-alias-label-primary); user-select: none;
      }
      .gg-combo-option:hover {
        background: color-mix(in srgb, var(--gg-kind-color, var(--dsw-alias-label-secondary)) 8%, var(--dsw-alias-bg-layer-2));
      }
      .gg-combo-option[data-selected="true"] {
        background: color-mix(in srgb, var(--gg-kind-color, var(--dsw-alias-brand-primary)) 8%, transparent);
        font-weight: 650;
      }
      .gg-combo-option[data-active="true"] {
        background: color-mix(in srgb, var(--gg-kind-color, var(--dsw-alias-label-secondary)) 12%, var(--dsw-alias-bg-layer-2));
      }
      .gg-combo-option-icon {
        display: inline-flex; align-items: center; justify-content: center; flex: none;
        width: 20px; height: 20px; border-radius: 6px;
        color: var(--gg-kind-color, var(--dsw-alias-label-secondary));
        background: color-mix(in srgb, var(--gg-kind-color, var(--dsw-alias-label-secondary)) 13%, transparent);
      }
      .gg-combo-option[data-selected="true"] .gg-combo-option-icon {
        background: color-mix(in srgb, var(--gg-kind-color, var(--dsw-alias-label-secondary)) 19%, transparent);
      }
      .gg-combo-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .gg-combo-option-kind {
        flex: none; padding: 1px 5px; border-radius: 999px; white-space: nowrap;
        font-size: 9.5px; font-weight: 600; line-height: 14px; letter-spacing: 0.02em;
        color: var(--gg-kind-color, var(--dsw-alias-label-secondary));
        background: color-mix(in srgb, var(--gg-kind-color, var(--dsw-alias-label-secondary)) 11%, transparent);
        border: 1px solid color-mix(in srgb, var(--gg-kind-color, var(--dsw-alias-label-secondary)) 24%, transparent);
      }
      .gg-combo-option-check {
        display: inline-flex; align-items: center; justify-content: center;
        box-sizing: border-box; width: 16px; height: 16px; flex: none; border-radius: 4.5px;
        border: 1.5px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-base); color: #fff;
        transition: background 0.12s ease, border-color 0.12s ease;
      }
      .gg-combo-option[data-selected="true"] .gg-combo-option-check {
        background: var(--gg-kind-color, var(--dsw-alias-brand-primary));
        border-color: var(--gg-kind-color, var(--dsw-alias-brand-primary));
      }
      .gg-combo-divider { height: 1px; margin: 3px 5px 1px; background: var(--dsw-alias-border-l1); }
      .gg-combo-footer {
        display: flex; align-items: center; gap: 8px; flex: none;
        padding: 5px 7px 6px 12px; border-top: 1px solid var(--dsw-alias-border-l1);
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 42%, var(--dsw-alias-bg-layer-1));
        font-size: 11px; color: var(--dsw-alias-label-secondary);
      }
      .gg-combo-footer-info { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .gg-combo-footer-done {
        flex: none; height: 24px; padding: 0 10px; border-radius: 6px; cursor: pointer;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
        color: var(--dsw-alias-brand-primary); font: inherit; font-size: 11.5px; font-weight: 600;
      }
      .gg-combo-footer-done:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent); }
      .gg-combo-footer-done:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .gg-combo-match { padding: 0; background: transparent; color: inherit; font-weight: 700; }
      .gg-combo-empty {
        padding: 18px 10px; text-align: center; font-size: 12px;
        color: var(--dsw-alias-label-secondary);
      }
      .gg-check {
        display: inline-flex; align-items: center; gap: 6px; font-size: 12px;
        color: var(--dsw-alias-label-primary); cursor: pointer; user-select: none; white-space: nowrap;
      }
      .gg-check input { width: 14px; height: 14px; margin: 0; accent-color: var(--dsw-alias-brand-primary); cursor: pointer; }
      .gg-toolbar-spacer { flex: 1 1 auto; }
      .gg-toolbar-right { display: flex; align-items: center; gap: 4px; flex: none; margin-left: auto; }
      .gg-search {
        display: flex; align-items: center; gap: 7px; height: 30px; padding: 0 10px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px;
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-secondary);
        min-width: 180px; flex: 0 1 260px;
      }
      .gg-search:focus-within { border-color: var(--dsw-alias-brand-primary); outline: 1px solid var(--dsw-alias-brand-primary); }
      .gg-search input {
        border: 0; outline: 0; background: transparent; color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 12px; min-width: 0; width: 100%;
      }
      .gg-search input::placeholder { color: var(--dsw-alias-label-secondary); }
      .gg-tool {
        height: 30px; min-width: 30px; padding: 0 8px; border: 1px solid transparent; border-radius: 9px;
        display: inline-flex; align-items: center; justify-content: center; gap: 5px;
        background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; font: inherit; font-size: 12px;
      }
      .gg-tool:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .gg-tool:disabled { opacity: 0.45; cursor: default; background: transparent; }
      .gg-tool:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .gg-tool[data-active="true"] { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .gg-tool.primary { background: var(--dsw-alias-brand-primary); color: #fff; padding: 0 11px; }
      .gg-tool.primary:hover { filter: brightness(1.06); background: var(--dsw-alias-brand-primary); color: #fff; }
      .gg-tool.danger { color: var(--dsw-alias-state-error-primary); }
      .gg-tool.danger:hover { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent); }
      .gg-divider { width: 1px; height: 18px; background: var(--dsw-alias-border-l1); margin: 0 3px; }
      .gg-body { display: flex; min-height: 0; flex: 1; gap: 10px; padding: 0 10px 10px; background: var(--dsw-alias-bg-base); position: relative; }
      .gg-scm-shell {
        width: var(--gg-body-scm-width, 300px); flex: none; min-height: 0; display: flex; overflow: hidden;
        opacity: 1; visibility: visible;
        transition: width 0.26s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.18s ease, visibility 0s linear 0s;
      }
      .gg-scm-shell[data-resizing="true"],
      .gg-scm-shell[data-resizing="true"] .gg-scm { transition: none; }
      .gg-scm-shell[data-collapsed="true"] {
        width: 0; opacity: 0; visibility: hidden; pointer-events: none;
        transition: width 0.26s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.16s ease, visibility 0s linear 0.26s;
      }
      .gg-scm {
        width: var(--gg-body-scm-width, 300px); flex: none; box-sizing: border-box; padding: 0; gap: 10px;
        display: flex; flex-direction: column; min-height: 0; background: transparent;
        transform: translateX(0);
        transition: transform 0.26s cubic-bezier(0.22, 0.61, 0.36, 1);
      }
      .gg-scm-shell[data-collapsed="true"] .gg-scm { transform: translateX(-14px); }
      .gg-scm-resizer {
        position: absolute; top: 0; bottom: 10px; width: 10px; z-index: 5;
        background: transparent; border: 0; padding: 0; cursor: col-resize; touch-action: none;
      }
      .gg-scm-resizer[data-collapsed="true"] { display: none; }
      .gg-dialog[data-resizing="true"],
      .gg-dialog[data-resizing="true"] * { cursor: col-resize !important; user-select: none; }
      .gg-scm-resizer::after {
        content: ""; position: absolute; top: 12px; bottom: 12px; left: 4px; width: 2px; border-radius: 2px;
        background: var(--dsw-alias-brand-primary);
        opacity: 0; pointer-events: none;
        transition: opacity 0.12s ease;
      }
      .gg-scm-resizer:hover::after {
        opacity: 1;
        transition-delay: 0.3s;
      }
      .gg-scm-resizer[data-active="true"]::after,
      .gg-scm-resizer:focus-visible::after {
        opacity: 1;
        transition-delay: 0s;
      }
      .gg-scm-resizer:focus-visible { outline: none; }
      .gg-scm-card {
        background: var(--dsw-alias-bg-layer-1);
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06);
        overflow: hidden;
      }
      .gg-scm-repos {
        flex: none; min-height: 0; max-height: 240px; padding: 0 8px 8px;
        display: flex; flex-direction: column;
        transition: padding 0.24s cubic-bezier(0.22, 0.61, 0.36, 1);
      }
      .gg-scm-repos[data-collapsed="true"] { padding: 0 8px; justify-content: center; }
      .gg-scm-repos[data-collapsed="true"] > .gg-scm-repos-head { padding: 10px 4px; }
      .gg-scm-repos-body {
        display: grid; grid-template-rows: 1fr; min-height: 0; opacity: 1; visibility: visible;
        transition: grid-template-rows 0.24s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.18s ease, visibility 0s linear 0s;
      }
      .gg-scm-repos-body[data-collapsed="true"] {
        grid-template-rows: 0fr; opacity: 0; visibility: hidden; pointer-events: none;
        transition: grid-template-rows 0.24s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.16s ease, visibility 0s linear 0.24s;
      }
      .gg-scm-repos-body-inner { min-height: 0; overflow: hidden; }
      .gg-scm-work {
        flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; overflow: hidden;
      }
      .gg-scm-work > .gg-center { flex: 1; }
      .gg-scm-repos-head {
        display: flex; align-items: center; padding: 6px 4px 4px; flex: none;
        transition: padding 0.24s cubic-bezier(0.22, 0.61, 0.36, 1);
      }
      .gg-scm-repos-toggle {
        display: inline-flex; align-items: center; gap: 6px; flex: 1; min-width: 0; padding: 0;
        border: 0; background: transparent; color: inherit; font: inherit; cursor: pointer; text-align: left;
      }
      .gg-scm-repos-toggle:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; border-radius: 4px; }
      .gg-scm-repos-toggle .gg-count-badge { margin-left: auto; }
      .gg-scm-repos-toggle[aria-expanded="false"] .gg-scm-chevron { transform: rotate(-90deg); }
      .gg-scm-repos-title { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary); }
      .gg-scm-worktree-list { display: grid; gap: 1px; min-height: 0; overflow: auto; }
      .gg-scm-worktree-row {
        display: flex; align-items: center; gap: 2px; min-width: 0; border-radius: 6px;
      }
      .gg-scm-worktree-row > .gg-scm-repo-root,
      .gg-scm-worktree-row > .gg-scm-worktree-child { flex: 1 1 auto; width: auto; }
      .gg-scm-repo-root, .gg-scm-worktree-child {
        display: flex; align-items: center; gap: 6px; width: 100%; box-sizing: border-box; min-width: 0; min-height: 28px;
        padding: 4px 6px; border: 0; border-radius: 6px; background: transparent;
        color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; text-align: left; cursor: pointer;
      }
      .gg-scm-worktree-child { padding-left: 24px; }
      .gg-scm-repo-root:hover:not(:disabled), .gg-scm-worktree-child:hover:not(:disabled) {
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
      }
      .gg-scm-repo-root:focus-visible, .gg-scm-worktree-child:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px;
      }
      .gg-scm-repo-root:disabled, .gg-scm-worktree-child:disabled { opacity: 0.45; cursor: default; }
      .gg-scm-worktree-row[data-active="true"] {
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
      }
      .gg-scm-worktree-row[data-current="true"] {
        box-shadow: inset 2px 0 0 var(--dsw-alias-brand-primary);
      }
      .gg-scm-worktree-row[data-current="true"] > .gg-scm-repo-root,
      .gg-scm-worktree-row[data-current="true"] > .gg-scm-worktree-child {
        color: var(--dsw-alias-brand-primary); font-weight: 600;
      }
      .gg-scm-worktree-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .gg-scm-worktree-branch {
        flex: 0 1 auto; min-width: 0; max-width: 92px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        font-size: 11px; font-weight: 400; color: var(--dsw-alias-label-secondary);
      }
      .gg-scm-worktree-row[data-current="true"] .gg-scm-worktree-branch { color: inherit; opacity: 0.8; }
      .gg-scm-worktree-tail {
        flex: none; display: grid; place-items: center; width: 24px; height: 22px;
      }
      .gg-scm-worktree-tail > * { grid-area: 1 / 1; }
      .gg-scm-worktree-count { transition: opacity 0.12s ease; }
      .gg-scm-worktree-row:hover .gg-scm-worktree-tail[data-has-sessions="true"] .gg-scm-worktree-count,
      .gg-scm-worktree-tail[data-has-sessions="true"]:has(.gg-scm-worktree-conversation:focus-visible) .gg-scm-worktree-count {
        opacity: 0;
      }
      .gg-scm-worktree-conversation {
        width: 22px; height: 22px; padding: 0; border: 0; border-radius: 5px;
        background: transparent; color: var(--dsw-alias-label-secondary);
        display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
        opacity: 0; pointer-events: none;
        transition: opacity 0.12s ease, background 0.12s ease, color 0.12s ease;
      }
      .gg-scm-worktree-row:hover .gg-scm-worktree-tail[data-has-sessions="true"] .gg-scm-worktree-conversation,
      .gg-scm-worktree-tail[data-has-sessions="true"] .gg-scm-worktree-conversation:focus-visible {
        opacity: 1; pointer-events: auto;
      }
      .gg-scm-worktree-conversation:hover {
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
      }
      .gg-scm-worktree-conversation[aria-disabled="true"] {
        cursor: default; opacity: 0.4;
      }
      .gg-scm-worktree-conversation[aria-disabled="true"]:hover {
        color: var(--dsw-alias-label-secondary); background: transparent;
      }
      .gg-scm-worktree-conversation:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px;
      }
      .gg-scm-worktree-here {
        flex: none; padding: 0 5px; line-height: 16px; border-radius: 999px; white-space: nowrap;
        font-size: 10px; font-weight: 600; color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent);
      }
      .gg-scm-worktrees-empty, .gg-scm-worktrees-error {
        padding: 6px 6px 2px; font-size: 11.5px; line-height: 1.45; color: var(--dsw-alias-label-secondary);
      }
      .gg-scm-worktrees-error { color: var(--dsw-alias-state-error-primary); }
      .gg-scm-toggle {
        width: 30px; height: 30px; padding: 0; border: 0; border-radius: 9px; background: transparent;
        color: var(--dsw-alias-label-secondary); display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; flex: none;
      }
      .gg-scm-toggle:hover {
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
        color: var(--dsw-alias-label-primary);
      }
      .gg-scm-toggle:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .gg-scm-toggle-icon {
        width: 18px; height: 18px; flex: none; display: block; background-color: currentColor;
        -webkit-mask-image: var(--gg-scm-toggle-icon); -webkit-mask-position: center;
        -webkit-mask-repeat: no-repeat; -webkit-mask-size: contain;
        mask-image: var(--gg-scm-toggle-icon); mask-position: center;
        mask-repeat: no-repeat; mask-size: contain;
      }
      .gg-scm-commit { padding: 12px; border-bottom: 1px solid var(--dsw-alias-border-l1); flex: none; }
      .gg-scm-input {
        width: 100%; box-sizing: border-box; resize: none; min-height: 34px; max-height: 160px;
        padding: 7px 10px; border: 1px solid color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent); border-radius: 9px;
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 12px; line-height: 18px; outline: 0; overflow-y: hidden;
      }
      .gg-scm-input:focus {
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 52%, transparent);
        outline: none;
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
      }
      .gg-scm-input::placeholder { color: var(--dsw-alias-label-secondary); }
      .gg-scm-commit-button { width: 100%; margin-top: 8px; justify-content: center; }
      .gg-scm-groups { flex: 1; overflow: auto; min-height: 0; padding: 6px 0 14px; }
      .gg-scm-group-head { display: flex; align-items: center; gap: 6px; padding: 8px 12px; }
      .gg-scm-group-toggle {
        display: inline-flex; align-items: center; gap: 6px; min-width: 0; padding: 0;
        border: 0; background: transparent; color: inherit; font: inherit; cursor: pointer;
      }
      .gg-scm-group-toggle:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; border-radius: 4px; }
      .gg-scm-chevron { flex: none; transition: transform 0.15s ease; }
      .gg-scm-group[data-collapsed="true"] .gg-scm-chevron { transform: rotate(-90deg); }
      .gg-scm-group-title { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary); }
      .gg-scm-group-body {
        margin: 0 12px 6px 20px; padding-left: 10px;
        border-left: 1px solid color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent);
      }
      .gg-scm-group-body .gg-scm-files { padding: 0; }
      .gg-scm-group-body .gg-scm-empty { padding: 4px 0 6px; }
      .gg-scm-files { padding: 0 6px; }
      .gg-scm-file {
        display: flex; align-items: center; gap: 2px; min-height: 20px; height: 20px; padding: 0 4px;
        border-radius: 7px;
      }
      .gg-scm-file:hover {
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, var(--dsw-alias-bg-base));
      }
      .gg-scm-file[data-active="true"] {
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
      }
      .gg-scm-file-name {
        display: flex; align-items: center; gap: 7px; flex: 1; min-width: 0;
        box-sizing: border-box; height: 20px;
        border: 0; background: transparent; color: var(--dsw-alias-label-primary);
        cursor: pointer; font: inherit; font-size: 12px; line-height: 16px; text-align: left; padding: 1px 2px;
      }
      .gg-scm-status {
        width: 16px; flex: none; text-align: center; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 11px; font-weight: 700; color: var(--dsw-alias-brand-primary);
      }
      .gg-scm-file-actions { display: flex; gap: 1px; opacity: 0; }
      .gg-scm-file:hover .gg-scm-file-actions, .gg-scm-file[data-active="true"] .gg-scm-file-actions { opacity: 1; }
      .gg-scm-file .gg-scm-mini { width: 20px; height: 20px; }
      .gg-scm-mini {
        width: 22px; height: 22px; border: 0; border-radius: 5px; background: transparent;
        color: var(--dsw-alias-label-secondary); display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; padding: 0; flex: none;
      }
      .gg-scm-mini:hover { background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); }
      .gg-scm-mini.danger:hover { color: var(--dsw-alias-state-error-primary); }
      .gg-scm-mini:disabled { opacity: 0.4; cursor: default; }
      .gg-scm-mini:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); }
      .gg-scm-empty { padding: 6px 20px 10px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
      .gg-scm-error {
        padding: 12px; font-size: 12px; line-height: 1.5;
        color: var(--dsw-alias-state-error-primary);
      }
      .gg-grow { flex: 1; }
      .gg-main {
        flex: 1; min-width: 0; display: flex; flex-direction: column; min-height: 0; overflow: hidden;
        background: var(--dsw-alias-bg-layer-1);
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06);
      }
      .gg-banner {
        display: flex; align-items: center; gap: 8px; padding: 7px 12px; flex: none;
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
        border-bottom: 1px solid var(--dsw-alias-border-l1); font-size: 12px; color: var(--dsw-alias-label-primary);
        flex-wrap: wrap;
      }
      .gg-banner .gg-tool { margin-left: auto; }
      .gg-list { flex: 1; overflow: auto; min-height: 0; scrollbar-gutter: stable; scroll-padding-top: 38px; }
      .gg-list-head {
        display: grid; grid-template-columns: var(--gg-lane-width) minmax(0, 1fr) 108px minmax(48px, auto) minmax(72px, 80px);
        align-items: center; gap: 10px; min-height: 38px; padding: 0 14px 0 12px; position: sticky; top: 0; z-index: 3;
        background: var(--dsw-alias-bg-base); border-bottom: 1px solid var(--dsw-alias-border-l1);
        font-size: 11.5px; color: var(--dsw-alias-label-secondary);
      }
      .gg-col-graph, .gg-col-description, .gg-col-date, .gg-col-author, .gg-col-commit { text-align: left; }
      .gg-row {
        display: grid; grid-template-columns: var(--gg-lane-width) minmax(0, 1fr) 108px minmax(48px, auto) minmax(72px, 80px);
        gap: 10px; align-items: center; min-height: 38px; height: 38px; box-sizing: border-box;
        padding: 0 14px 0 12px; border: 0;
        --gg-row-line: color-mix(in srgb, var(--dsw-alias-border-l1) 48%, transparent);
        box-shadow: inset 0 -1px 0 var(--gg-row-line);
        background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; width: 100%;
        position: relative; appearance: none;
      }
      .gg-row:hover {
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, var(--dsw-alias-bg-base));
      }
      .gg-row:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
      .gg-row[data-selected="true"] {
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent);
        box-shadow: inset 3px 0 0 var(--dsw-alias-brand-primary), inset 0 -1px 0 var(--gg-row-line);
      }
      .gg-row[data-compare="true"] { box-shadow: inset 3px 0 0 var(--dsw-alias-brand-primary), inset 0 -1px 0 var(--gg-row-line); }
      .gg-row[data-compact="true"] { min-height: 24px; height: 24px; }
      .gg-lane-cell { display: flex; align-items: center; justify-content: flex-start; height: 100%; min-width: 0; }
      .gg-lane-svg { display: block; overflow: visible; flex: none; }
      .gg-lane-svg path { fill: none; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
      .gg-lane-svg .gg-working-link {
        fill: none; stroke: var(--gg-working-edge, var(--dsw-alias-state-warn-primary)); stroke-width: 1.6;
        stroke-linecap: round; stroke-dasharray: 3 3;
      }
      .gg-lane-svg .gg-working-lane circle { stroke-dasharray: 2.4 2.4; }
      .gg-lane-placeholder { width: 16px; height: 16px; border-radius: 50%; border: 1.5px solid var(--dsw-alias-border-l2); flex: none; }
      .gg-row-main { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
      .gg-row-title { display: flex; align-items: center; gap: 6px; min-width: 0; }
      .gg-row-title .gg-ref-chips { flex: 0 0 auto; max-width: 70%; min-width: 0; }
      .gg-row-title .gg-subject { flex: 1 1 0; min-width: 0; }
      .gg-row-date, .gg-row-author {
        min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        color: var(--dsw-alias-label-secondary); font-size: 11.5px;
      }
      .gg-subject { font-size: 11px; font-weight: 400; line-height: 1.3; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .gg-row-meta { display: flex; align-items: center; gap: 6px; min-width: 0; color: var(--dsw-alias-label-secondary); font-size: 11px; overflow: hidden; white-space: nowrap; }
      .gg-row-meta .gg-ref-chips { flex: 0 1 auto; overflow: hidden; }
      .gg-meta-author { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 180px; }
      .gg-meta-sep { opacity: 0.6; }
      .gg-row-side { display: flex; align-items: center; justify-content: flex-start; gap: 8px; min-width: 0; color: var(--dsw-alias-label-secondary); font-size: 11px; }
      .gg-hash { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px; }
      .gg-row-more { opacity: 0; width: 22px; height: 22px; border: 0; border-radius: 5px; background: transparent; color: var(--dsw-alias-label-secondary); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; flex: none; }
      .gg-row:hover .gg-row-more, .gg-row-more:focus-visible { opacity: 1; }
      .gg-row-more:hover { background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); }
      .gg-ref-chips { display: flex; align-items: center; gap: 4px; flex-wrap: nowrap; overflow: hidden; }
      .gg-ref-chip {
        --gg-ref-radius: 6px;
        display: inline-flex; align-items: center; gap: 3px; max-width: 260px; flex: none;
        padding: 1px 4px; border-radius: var(--gg-ref-radius); font-size: 10.5px; line-height: 17px; white-space: nowrap;
        font-weight: 600; color: var(--gg-ref-color, #64748b);
        background: color-mix(in srgb, var(--gg-ref-color, #64748b) 14%, var(--dsw-alias-bg-layer-1));
        border: 1px solid color-mix(in srgb, var(--gg-ref-color, #64748b) 46%, transparent);
        overflow: hidden;
      }
      .gg-ref-chip-icon { width: 11px; height: 11px; flex: none; display: block; fill: currentColor; }
      .gg-ref-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .gg-ref-chip-pair { gap: 3px; }
      .gg-ref-chip-pair-local { color: var(--dsw-alias-label-primary); font-weight: 650; }
      .gg-ref-chip-sep {
        flex: none; width: 1px; align-self: stretch; margin: 2px 1px;
        background: color-mix(in srgb, var(--gg-ref-color, #64748b) 42%, transparent);
      }
      .gg-ref-chip-remote {
        flex: 0 1 auto; min-width: 0; font-style: italic; font-weight: 500;
        color: var(--dsw-alias-label-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .gg-ref-chip-remote:hover { color: var(--dsw-alias-label-primary); }
      .gg-ref-chip[data-current="true"] { position: relative; overflow: visible; }
      .gg-ref-chip[data-current="true"]::after {
        content: ""; position: absolute; inset: -1.5px; padding: 1.5px;
        border-radius: calc(var(--gg-ref-radius, 6px) + 1.5px);
        background: conic-gradient(
          from var(--gg-beam-angle, 0deg),
          transparent 0deg,
          transparent 45deg,
          color-mix(in srgb, var(--gg-ref-color, #64748b) 45%, transparent) 75deg,
          var(--gg-ref-color, #64748b) 110deg,
          #ffffff 130deg,
          var(--gg-ref-color, #64748b) 150deg,
          transparent 195deg,
          transparent 360deg
        );
        -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
        -webkit-mask-composite: xor;
        mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
        mask-composite: exclude;
        animation: gg-border-beam 2.8s linear infinite;
        pointer-events: none;
      }
      @keyframes gg-border-beam { to { --gg-beam-angle: 360deg; } }
      .gg-working-row .gg-lane-placeholder { border-style: dashed; border-color: var(--dsw-alias-state-warn-primary); }
      .gg-working-row .gg-subject { color: var(--dsw-alias-state-warn-primary); }
      .gg-working-row .gg-ref-chip { flex: 0 1 auto; min-width: 0; }
      .gg-ai-button {
        display: inline-flex; align-items: center; justify-content: center; flex: none;
        width: 24px; height: 24px; padding: 0; border: 0; border-radius: 6px; cursor: pointer;
        color: var(--dsw-alias-brand-primary);
        background: transparent;
      }
      .gg-ai-button:hover:not(:disabled) {
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
      }
      .gg-ai-button:disabled { opacity: 0.45; cursor: default; }
      .gg-ai-button:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .gg-ai-button[data-active="true"] {
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
      }
      .gg-ai-icon { display: block; flex: none; }
      .gg-section-head-action .gg-section-title { flex: none; }
      .gg-ai-spinner {
        width: 14px; height: 14px; box-sizing: border-box; border-radius: 50%;
        border: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent);
        border-top-color: var(--dsw-alias-brand-primary); animation: gg-spin 0.8s linear infinite;
      }
      .gg-worktree-row-kind { flex: none; white-space: nowrap; color: var(--dsw-alias-label-secondary); font-size: 11.5px; }
      .gg-worktree-item-creator {
        color: var(--dsw-alias-label-secondary); font-size: 11.5px;
      }
      .gg-inline-detail {
        display: grid; grid-template-columns: var(--gg-lane-width, 60px) minmax(0, 1fr);
        border-bottom: 1px solid var(--dsw-alias-border-l1);
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 4%, var(--dsw-alias-bg-base));
        position: relative; flex: none;
      }
      .gg-inline-lanes { position: relative; min-height: 100%; }
      .gg-inline-lane-line {
        position: absolute; top: 0; bottom: 0; width: 2.4px; transform: translateX(-1.2px);
        border-radius: 2px;
      }
      .gg-inline-lane-line.gg-inline-lane-dashed {
        width: 1.8px;
        background-image: repeating-linear-gradient(
          to bottom,
          var(--gg-working-edge, var(--dsw-alias-state-warn-primary)) 0,
          var(--gg-working-edge, var(--dsw-alias-state-warn-primary)) 3px,
          transparent 3px,
          transparent 6px
        );
        transform: translateX(-0.8px);
      }
      .gg-inline-content { min-width: 0; padding: 12px 14px 16px 22px; }
      .gg-inline-grid {
        display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
        gap: 26px; align-items: start;
      }
      .gg-diff-layout {
        display: grid; grid-template-columns: minmax(170px, 230px) minmax(0, 1fr);
        gap: 12px; align-items: start; min-width: 0;
      }
      .gg-diff-files-col { min-width: 0; }
      .gg-diff-main {
        min-width: 0; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        overflow: hidden; background: var(--dsw-alias-bg-base);
      }
      .gg-diff-main .gg-diff-head {
        display: flex; align-items: center; gap: 6px; padding: 5px 8px;
        border-bottom: 1px solid var(--dsw-alias-border-l1);
        color: var(--dsw-alias-label-secondary); font-size: 10.5px;
      }
      .gg-diff-close {
        margin-left: auto; width: 22px; height: 22px; padding: 0; border: 0; border-radius: 5px;
        background: transparent; color: var(--dsw-alias-label-secondary);
        display: inline-flex; align-items: center; justify-content: center; cursor: pointer; flex: none;
      }
      .gg-diff-close:hover {
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
        color: var(--dsw-alias-label-primary);
      }
      .gg-diff-close:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .gg-inline-meta, .gg-inline-files { min-width: 0; }
      .gg-inline-head { display: flex; flex-direction: column; gap: 4px; margin-bottom: 10px; }
      .gg-inline-block { min-width: 0; }
      .gg-inline-center { min-height: 110px; padding: 18px; }
      .gg-skeleton { pointer-events: none; }
      .gg-skeleton-bar, .gg-skeleton-box {
        display: block; flex: none; border-radius: 4px;
        background: linear-gradient(90deg,
          color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent) 20%,
          color-mix(in srgb, var(--dsw-alias-label-primary) 13%, transparent) 40%,
          color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent) 60%);
        background-size: 300% 100%;
        animation: gg-skeleton-shimmer 1.4s ease-in-out infinite;
      }
      .gg-skeleton-bar { height: 10px; }
      .gg-skeleton-box { width: 16px; height: 16px; }
      @keyframes gg-skeleton-shimmer {
        from { background-position: 100% 0; }
        to { background-position: 0 0; }
      }
      .gg-skeleton-meta {
        display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 3px 10px; align-items: center;
      }
      .gg-skeleton-meta .gg-skeleton-bar { height: 14px; }
      .gg-skeleton-message {
        display: flex; flex-direction: column; gap: 7px; margin-top: 9px; padding: 8px 10px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px;
        background: var(--dsw-alias-bg-base);
      }
      .gg-skeleton-message .gg-skeleton-bar { height: 11px; }
      .gg-skeleton-section-head {
        display: flex; align-items: center; gap: 6px; height: 16px; margin-bottom: 6px;
      }
      .gg-skeleton-section-head .gg-skeleton-bar { width: 84px; height: 11px; }
      .gg-skeleton-section-head .gg-skeleton-box { width: 18px; height: 16px; border-radius: 8px; }
      .gg-skeleton-file-row {
        display: flex; align-items: center; gap: 7px; min-height: 28px; padding: 3px 8px;
        border-bottom: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 60%, transparent);
      }
      .gg-skeleton-file-row:last-child { border-bottom: 0; }
      .gg-skeleton-file-main { display: flex; align-items: center; flex: 1; min-width: 0; }
      .gg-skeleton-file-main .gg-skeleton-bar { height: 10px; max-width: 100%; }
      .gg-skeleton-file-row .gg-skeleton-stat { flex: none; width: 34px; height: 8px; }
      .gg-skeleton-empty { display: flex; align-items: center; justify-content: center; min-height: 79px; }
      .gg-inline-detail .gg-body-text { margin-top: 9px; padding: 8px 10px; background: var(--dsw-alias-bg-base); }
      .gg-inline-detail .gg-empty-detail { padding: 16px; }
      .gg-inline-oid { word-break: break-all; }
      .gg-detail-title { flex: 1; min-width: 0; font-size: 15px; font-weight: 650; line-height: 1.4; letter-spacing: -0.01em; word-break: break-word; }
      .gg-detail-sub { display: flex; align-items: center; gap: 7px; margin-top: 7px; color: var(--dsw-alias-label-secondary); font-size: 11.5px; flex-wrap: wrap; }
      .gg-meta-grid { display: grid; grid-template-columns: 76px minmax(0, 1fr); gap: 7px 10px; font-size: 12px; }
      .gg-inline-meta-grid { grid-template-columns: 72px minmax(0, 1fr); gap: 3px 10px; }
      .gg-meta-label { color: var(--dsw-alias-label-secondary); }
      .gg-meta-value { min-width: 0; overflow-wrap: anywhere; }
      .gg-meta-value.mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 10.5px; }
      .gg-parent-link {
        color: var(--dsw-alias-brand-primary); cursor: pointer; margin-right: 8px;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px;
      }
      .gg-parent-link:hover { text-decoration: underline; }
      .gg-parent-link:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; border-radius: 3px; }
      .gg-body-text {
        white-space: pre-wrap; overflow-wrap: anywhere; margin: 12px 0 0; padding: 10px 12px;
        border-radius: 9px; background: var(--dsw-alias-bg-base); border: 1px solid var(--dsw-alias-border-l1);
        font: inherit; font-size: 12px; line-height: 1.36; color: var(--dsw-alias-label-primary); max-height: 180px; overflow: auto;
      }
      .gg-section { margin-top: 16px; }
      .gg-section-head { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; }
      .gg-section-title { font-size: 11px; font-weight: 650; text-transform: uppercase; letter-spacing: 0.06em; color: var(--dsw-alias-label-secondary); flex: 1; }
      .gg-count-badge { font-size: 10px; color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-layer-2); border-radius: 9px; padding: 0 6px; line-height: 16px; }
      .gg-file-list { border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; overflow: hidden; }
      .gg-file-row {
        display: flex; align-items: center; gap: 7px; width: 100%; min-height: 28px; padding: 3px 8px;
        border: 0; border-bottom: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 60%, transparent);
        background: transparent; color: var(--dsw-alias-label-primary); cursor: pointer; text-align: left; font: inherit; font-size: 11px;
      }
      .gg-file-row:last-child { border-bottom: 0; }
      .gg-file-row:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, var(--dsw-alias-bg-base)); }
      .gg-file-row[data-active="true"] { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); }
      .gg-file-status {
        width: 16px; height: 16px; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center;
        font-size: 9px; font-weight: 700; flex: none; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary);
      }
      .gg-file-status[data-kind="A"] { color: var(--dsw-alias-state-success-primary); }
      .gg-file-status[data-kind="D"] { color: var(--dsw-alias-state-error-primary); }
      .gg-file-status[data-kind="R"], .gg-file-status[data-kind="C"] { color: var(--dsw-alias-state-warn-primary); }
      .gg-file-status[data-kind="U"] { color: var(--dsw-alias-state-error-primary); }
      .gg-file-status[data-kind="?"] { color: var(--dsw-alias-state-warn-primary); }
      .gg-file-main { display: flex; align-items: center; gap: 6px; flex: 1; min-width: 0; }
      .gg-file-main .gg-file-path { flex: 0 1 auto; }
      .gg-file-stats {
        flex: none; white-space: nowrap; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 10px; color: var(--dsw-alias-label-secondary);
      }
      .gg-file-add { color: var(--dsw-alias-state-success-primary); }
      .gg-file-del { color: var(--dsw-alias-state-error-primary); }
      .gg-file-path { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 10.5px; }
      .gg-file-original { color: var(--dsw-alias-label-secondary); font-size: 10px; }
      .gg-diff-wrap { margin-top: 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; overflow: hidden; background: var(--dsw-alias-bg-base); }
      .gg-diff-head { display: flex; align-items: center; gap: 6px; padding: 5px 8px; border-bottom: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); font-size: 10.5px; }
      .gg-diff-head .gg-file-path { font-size: 10.5px; }
      .gg-diff { margin: 0; max-height: 360px; overflow: auto; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 10.5px; line-height: 1.55; }
      .gg-diff-line { display: flex; min-width: max-content; padding-right: 8px; white-space: pre; }
      .gg-diff-line.add { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 13%, transparent); }
      .gg-diff-line.del { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 13%, transparent); }
      .gg-diff-line.meta { color: var(--dsw-alias-label-secondary); }
      .gg-diff-line.hunk { color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent); }
      .gg-diff-num { width: 34px; flex: none; text-align: right; padding-right: 7px; color: var(--dsw-alias-label-secondary); opacity: 0.65; user-select: none; }
      .gg-diff-code { flex: 1; padding-left: 6px; white-space: pre; }
      .gg-split-diff { max-height: 560px; overflow: auto; font-size: 10.5px; line-height: 1.5; }
      .gg-split-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); min-width: 0; }
      .gg-split-row.gg-split-meta, .gg-split-row.gg-split-hunk {
        display: block; padding: 1px 8px; white-space: pre; overflow: hidden; text-overflow: ellipsis;
      }
      .gg-split-row.gg-split-meta {
        color: var(--dsw-alias-label-secondary);
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 2%, transparent);
      }
      .gg-split-row.gg-split-hunk {
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent);
      }
      .gg-split-side {
        display: flex; min-width: 0; overflow: hidden;
        border-right: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 70%, transparent);
      }
      .gg-split-side.gg-split-new-side { border-right: 0; }
      .gg-split-side.gg-split-del { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 13%, transparent); }
      .gg-split-side.gg-split-add { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 13%, transparent); }
      .gg-split-side.gg-split-empty { background: color-mix(in srgb, var(--dsw-alias-label-primary) 3%, transparent); }
      .gg-split-num {
        width: 30px; flex: none; text-align: right; padding-right: 6px;
        color: var(--dsw-alias-label-secondary); opacity: 0.65; user-select: none;
      }
      .gg-split-code { flex: 1; min-width: 0; padding-left: 6px; white-space: pre; overflow: hidden; text-overflow: clip; }
      .gg-empty-detail { padding: 30px 18px; text-align: center; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.6; }
      .gg-empty-icon { width: 42px; height: 42px; border-radius: 50%; margin: 0 auto 10px; display: flex; align-items: center; justify-content: center; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); }
      .gg-center { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 9px; padding: 30px; text-align: center; color: var(--dsw-alias-label-secondary); font-size: 12px; }
      .gg-list > .gg-center { min-height: 220px; }
      .gg-center strong { color: var(--dsw-alias-label-primary); font-size: 14px; font-weight: 650; }
      .gg-spinner { width: 18px; height: 18px; border: 2px solid var(--dsw-alias-border-l2); border-top-color: var(--dsw-alias-brand-primary); border-radius: 50%; animation: gg-spin 0.8s linear infinite; }
      @keyframes gg-spin { to { transform: rotate(360deg); } }
      .gg-load-more { display: flex; justify-content: center; padding: 12px; }
      .gg-menu-backdrop { position: fixed; inset: 0; z-index: 1100; background: transparent; }
      .gg-menu {
        position: fixed; z-index: 1101; min-width: 208px; max-width: 286px; max-height: min(480px, 80vh); overflow: auto;
        padding: 5px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px;
        background: var(--dsw-alias-bg-overlay); box-shadow: 0 12px 36px rgba(0, 0, 0, 0.22);
      }
      .gg-menu-item {
        display: flex; align-items: center; gap: 8px; width: 100%; min-height: 30px; padding: 5px 8px;
        border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-primary);
        cursor: pointer; text-align: left; font: inherit; font-size: 12px;
      }
      .gg-menu-item:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 9%, var(--dsw-alias-bg-overlay)); }
      .gg-menu-item:disabled { opacity: 0.45; cursor: default; background: transparent; }
      .gg-menu-item.danger { color: var(--dsw-alias-state-error-primary); }
      .gg-menu-item .gg-menu-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .gg-menu-item .gg-hash { flex: none; color: var(--dsw-alias-label-secondary); }
      .gg-menu-sep { height: 1px; background: var(--dsw-alias-border-l1); margin: 4px 2px; }
      .gg-menu-head { padding: 5px 8px 4px; font-size: 10px; font-weight: 650; text-transform: uppercase; letter-spacing: 0.06em; color: var(--dsw-alias-label-secondary); }
      .gg-toast-wrap { position: fixed; left: 50%; top: 18px; transform: translateX(-50%); z-index: 1200; display: flex; flex-direction: column; gap: 6px; align-items: center; pointer-events: none; }
      .gg-toast {
        max-width: min(560px, 80vw); padding: 8px 12px; border-radius: 8px; font-size: 12px; line-height: 1.4;
        background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary);
        border: 1px solid var(--dsw-alias-border-l1); box-shadow: 0 8px 28px rgba(0, 0, 0, 0.24);
        transform-origin: top center;
        animation: gg-toast-in 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;
        will-change: transform, opacity;
      }
      .gg-toast[data-leaving="true"] { animation: gg-toast-out 0.2s cubic-bezier(0.4, 0, 1, 1) both; }
      @keyframes gg-toast-in {
        from { opacity: 0; transform: translateY(-16px) scale(0.97); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes gg-toast-out {
        from { opacity: 1; transform: translateY(0) scale(1); }
        to { opacity: 0; transform: translateY(-16px) scale(0.97); }
      }
      .gg-toast.error { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 45%, var(--dsw-alias-border-l1)); color: var(--dsw-alias-state-error-primary); }
      .gg-toast.success { border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 45%, var(--dsw-alias-border-l1)); }
      .gg-modal-backdrop { position: fixed; inset: 0; z-index: 1150; display: flex; align-items: center; justify-content: center; padding: 24px; background: rgba(8, 10, 14, 0.45); }
      .gg-modal {
        width: min(430px, 92vw); border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px;
        background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary);
        box-shadow: 0 18px 58px rgba(0, 0, 0, 0.35); padding: 18px;
      }
      .gg-modal-title { font-size: 14px; font-weight: 650; margin-bottom: 6px; }
      .gg-modal-body { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.55; margin-bottom: 14px; white-space: pre-line; }
      .gg-modal-body strong { color: var(--dsw-alias-label-primary); font-weight: 600; }
      .gg-modal-body.gg-worktree-delete-body { margin-bottom: 0; white-space: normal; }
      .gg-worktree-delete-lead { margin: 0 0 10px; font-size: 12px; line-height: 1.55; }
      .gg-worktree-delete-card {
        margin-bottom: 10px; overflow: hidden; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 9px; background: var(--dsw-alias-bg-base);
      }
      .gg-worktree-delete-row {
        display: grid; grid-template-columns: 76px minmax(0, 1fr); gap: 10px;
        align-items: start; padding: 8px 10px; font-size: 11.5px; line-height: 1.45;
      }
      .gg-worktree-delete-row + .gg-worktree-delete-row { border-top: 1px solid var(--dsw-alias-border-l1); }
      .gg-worktree-delete-label { color: var(--dsw-alias-label-secondary); white-space: nowrap; }
      .gg-worktree-delete-path {
        min-width: 0; color: var(--dsw-alias-label-primary); overflow-wrap: anywhere; user-select: all;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 10.5px;
      }
      .gg-worktree-delete-branch {
        display: inline-flex; align-items: center; max-width: 100%; padding: 1px 7px; border-radius: 999px;
        overflow-wrap: anywhere; color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 10.5px;
      }
      .gg-worktree-delete-effects { display: grid; gap: 6px; margin-bottom: 10px; }
      .gg-worktree-delete-effect {
        display: flex; align-items: flex-start; gap: 7px; font-size: 11.5px; line-height: 1.45;
      }
      .gg-worktree-delete-effect-icon { flex: none; margin-top: 1px; }
      .gg-worktree-delete-effect.remove .gg-worktree-delete-effect-icon { color: var(--dsw-alias-state-error-primary); }
      .gg-worktree-delete-effect.keep .gg-worktree-delete-effect-icon { color: var(--dsw-alias-state-success-primary); }
      .gg-worktree-delete-notice {
        display: flex; align-items: flex-start; gap: 7px; padding: 8px 10px; border-radius: 8px;
        font-size: 11.5px; line-height: 1.45;
      }
      .gg-worktree-delete-notice + .gg-worktree-delete-notice { margin-top: 6px; }
      .gg-worktree-delete-notice.warn {
        color: var(--dsw-alias-label-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, var(--dsw-alias-bg-base));
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 28%, var(--dsw-alias-border-l1));
      }
      .gg-worktree-delete-notice.danger {
        color: var(--dsw-alias-state-error-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, var(--dsw-alias-bg-base));
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 34%, var(--dsw-alias-border-l1));
      }
      .gg-worktree-delete-notice svg { flex: none; margin-top: 1px; }
      .gg-modal.gg-analysis-modal {
        width: min(720px, 92vw); max-height: min(86vh, 860px); padding: 0;
        display: flex; flex-direction: column; overflow: hidden;
      }
      .gg-analysis-head {
        display: flex; align-items: flex-start; gap: 10px; padding: 16px 18px 12px;
        border-bottom: 1px solid var(--dsw-alias-border-l1); flex: none;
      }
      .gg-ai-mark {
        width: 28px; height: 28px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center;
        flex: none; font-size: 10px; font-weight: 750; letter-spacing: 0.04em;
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, transparent);
      }
      .gg-analysis-headtext { flex: 1; min-width: 0; display: grid; gap: 3px; }
      .gg-analysis-headtext .gg-modal-title { margin: 0; }
      .gg-analysis-meta {
        color: var(--dsw-alias-label-secondary); font-size: 11px;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .gg-analysis-target {
        color: var(--dsw-alias-label-secondary); font-size: 11px;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .gg-analysis-body {
        padding: 16px 18px 18px; overflow: auto; min-height: 0; display: grid; gap: 14px; align-content: start;
      }
      .gg-analysis-loading {
        display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 24px 10px;
        text-align: center; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.55;
      }
      .gg-analysis-loading strong { color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 650; }
      .gg-analysis-error, .gg-analysis-warning {
        padding: 9px 11px; border-radius: 8px; font-size: 11.5px; line-height: 1.5;
        white-space: pre-wrap; overflow-wrap: anywhere;
      }
      .gg-analysis-error {
        color: var(--dsw-alias-state-error-primary);
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 42%, var(--dsw-alias-border-l1));
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, var(--dsw-alias-bg-base));
      }
      .gg-analysis-warning {
        color: var(--dsw-alias-state-warn-primary);
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 42%, var(--dsw-alias-border-l1));
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, var(--dsw-alias-bg-base));
      }
      .gg-analysis-section-title {
        display: flex; align-items: center; gap: 6px; margin: 0 0 7px;
        font-size: 11px; font-weight: 650; text-transform: uppercase; letter-spacing: 0.06em;
        color: var(--dsw-alias-label-secondary);
      }
      .gg-analysis-summary {
        margin: 0; font-size: 12.5px; line-height: 1.6; color: var(--dsw-alias-label-primary);
        white-space: pre-wrap; overflow-wrap: anywhere;
      }
      .gg-analysis-feature {
        display: grid; gap: 7px; padding: 10px 11px; border-radius: 9px;
        border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base);
      }
      .gg-analysis-feature + .gg-analysis-feature { margin-top: 8px; }
      .gg-analysis-feature-head { display: flex; align-items: flex-start; gap: 8px; }
      .gg-analysis-feature-name { flex: 1; min-width: 0; font-size: 12.5px; font-weight: 650; line-height: 1.4; }
      .gg-analysis-feature-change {
        margin: 0; font-size: 12px; line-height: 1.55; color: var(--dsw-alias-label-primary);
        white-space: pre-wrap; overflow-wrap: anywhere;
      }
      .gg-analysis-files { display: flex; flex-wrap: wrap; gap: 5px; }
      .gg-analysis-file {
        max-width: 100%; min-width: 0; display: inline-flex; align-items: center; padding: 2px 6px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 5px; background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-secondary); font: inherit; font-size: 10.5px; cursor: pointer;
      }
      .gg-analysis-file span {
        min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      }
      .gg-analysis-file:hover:not(:disabled) { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .gg-analysis-file:disabled { cursor: default; }
      .gg-analysis-file:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .gg-analysis-confidence {
        flex: none; padding: 1px 7px; border-radius: 999px; font-size: 10px; font-weight: 650; line-height: 17px;
      }
      .gg-analysis-confidence[data-confidence="high"] {
        color: var(--dsw-alias-state-success-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent);
      }
      .gg-analysis-confidence[data-confidence="medium"] {
        color: var(--dsw-alias-state-warn-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, transparent);
      }
      .gg-analysis-confidence[data-confidence="low"] {
        color: var(--dsw-alias-label-secondary);
        background: var(--dsw-alias-bg-layer-2);
      }
      .gg-analysis-list {
        margin: 0; padding-left: 18px; display: grid; gap: 4px;
        color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.5;
        white-space: pre-wrap; overflow-wrap: anywhere;
      }
      .gg-analysis-raw {
        margin: 0; padding: 10px 12px; max-height: 340px; overflow: auto;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-base);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px; line-height: 1.5;
        white-space: pre-wrap; overflow-wrap: anywhere;
      }
      .gg-analysis-footer {
        display: flex; align-items: flex-end; gap: 12px; padding: 11px 18px 14px;
        border-top: 1px solid var(--dsw-alias-border-l1); flex: none; background: var(--dsw-alias-bg-layer-1);
      }
      .gg-analysis-note { flex: 1; min-width: 0; color: var(--dsw-alias-label-secondary); font-size: 10.5px; line-height: 1.45; }
      .gg-analysis-actions { display: flex; gap: 7px; flex: none; }
      .gg-modal.gg-sessions-modal {
        width: min(680px, 92vw); max-height: min(82vh, 760px); padding: 0;
        display: flex; flex-direction: column; overflow: hidden;
      }
      .gg-sessions-head {
        display: flex; align-items: flex-start; gap: 10px; padding: 16px 18px 12px;
        border-bottom: 1px solid var(--dsw-alias-border-l1); flex: none;
      }
      .gg-sessions-mark {
        width: 30px; height: 30px; border-radius: 9px; flex: none;
        display: inline-flex; align-items: center; justify-content: center;
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent);
      }
      .gg-sessions-headtext { flex: 1; min-width: 0; display: grid; gap: 3px; }
      .gg-sessions-headtext .gg-modal-title { margin: 0; }
      .gg-sessions-sub {
        color: var(--dsw-alias-label-secondary); font-size: 11.5px;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .gg-sessions-list { padding: 12px 14px; overflow: auto; min-height: 0; display: grid; gap: 8px; }
      .gg-session-card {
        display: grid; gap: 8px; width: 100%; padding: 11px 13px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
        cursor: pointer; font: inherit; text-align: left;
      }
      .gg-session-card:hover {
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 48%, var(--dsw-alias-border-l1));
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-bg-base));
      }
      .gg-session-card:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .gg-session-card[data-current="true"] {
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 42%, var(--dsw-alias-border-l1));
      }
      .gg-session-card-head { display: flex; align-items: center; gap: 7px; min-width: 0; }
      .gg-session-card-icon { flex: none; color: var(--dsw-alias-brand-primary); }
      .gg-session-card-title {
        flex: 1; min-width: 0; font-size: 13px; font-weight: 650; line-height: 1.4;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .gg-session-card-badge {
        flex: none; padding: 1px 7px; border-radius: 999px; font-size: 10px; font-weight: 600; line-height: 17px;
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent);
      }
      .gg-session-card-badge[data-kind="live"] {
        color: var(--dsw-alias-state-success-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent);
        border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 28%, transparent);
      }
      .gg-session-card-open {
        flex: none; display: inline-flex; align-items: center; gap: 4px;
        color: var(--dsw-alias-brand-primary); font-size: 11.5px; font-weight: 600; white-space: nowrap;
      }
      .gg-session-meta {
        display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 3px 10px;
        font-size: 11.5px; line-height: 1.45;
      }
      .gg-session-meta-label { color: var(--dsw-alias-label-secondary); }
      .gg-session-meta-value { min-width: 0; color: var(--dsw-alias-label-primary); overflow-wrap: anywhere; }
      .gg-session-meta-value.gg-session-mono {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 10.5px; color: var(--dsw-alias-label-secondary); user-select: all;
      }
      .gg-sessions-foot {
        padding: 10px 18px 12px; border-top: 1px solid var(--dsw-alias-border-l1);
        display: flex; justify-content: flex-end; flex: none; background: var(--dsw-alias-bg-layer-1);
      }
      .gg-field { display: flex; flex-direction: column; gap: 5px; margin-bottom: 11px; }
      .gg-field label { font-size: 11px; color: var(--dsw-alias-label-secondary); }
      .gg-field input, .gg-field textarea, .gg-field select {
        width: 100%; box-sizing: border-box; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px;
        padding: 7px 9px; outline: none;
      }
      .gg-field input:focus, .gg-field textarea:focus, .gg-field select:focus { border-color: var(--dsw-alias-brand-primary); }
      .gg-field textarea { min-height: 62px; resize: vertical; }
      .gg-modal-actions { display: flex; justify-content: flex-end; gap: 7px; margin-top: 14px; }
      .gg-btn {
        height: 30px; padding: 0 11px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); cursor: pointer; font: inherit; font-size: 12px;
      }
      .gg-btn:hover { background: var(--dsw-alias-bg-layer-2); }
      .gg-btn.primary { background: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); color: #fff; }
      .gg-btn.primary:hover { filter: brightness(1.06); }
      .gg-btn.primary.gg-scm-commit-button {
        background: #a8d4f5; border-color: #96c8ee; color: #14324a;
      }
      .gg-btn.primary.gg-scm-commit-button:hover:not(:disabled) {
        background: #b9defa; border-color: #a6d3f4; filter: none;
      }
      .gg-btn.danger { background: var(--dsw-alias-state-error-primary); border-color: var(--dsw-alias-state-error-primary); color: #fff; }
      .gg-btn:disabled { opacity: 0.5; cursor: default; }
      .gg-check-line { display: flex; align-items: flex-start; gap: 7px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); margin: 9px 0; line-height: 1.45; }
      .gg-check-line input { margin: 2px 0 0; }
      .gg-settings-panel {
        position: absolute; top: 112px; right: 14px; z-index: 20; width: 230px; padding: 8px;
        background: var(--dsw-alias-bg-overlay); border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
        box-shadow: 0 12px 36px rgba(0, 0, 0, 0.22);
      }
      .gg-setting-row { display: flex; align-items: center; gap: 8px; min-height: 28px; padding: 2px 5px; font-size: 12px; cursor: pointer; border-radius: 6px; }
      .gg-setting-row:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent); }
      .gg-setting-row input { margin: 0; }
      .gg-setting-row span { flex: 1; }
      .gg-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
      .gg-truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .gg-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
      @media (max-width: 1180px) {
        .gg-body { --gg-body-scm-width: 260px; }
        .gg-meta-author { max-width: 110px; }
        .gg-row-author, .gg-col-author { display: none; }
        .gg-list-head, .gg-row { grid-template-columns: var(--gg-lane-width) minmax(0, 1fr) 108px minmax(72px, 80px); }
      }
      @media (max-width: 920px) {
        .gg-backdrop { padding: 0; }
        .gg-dialog { width: 100vw; height: 100vh; max-width: none; max-height: none; border-radius: 0; border: 0; box-shadow: none; }
        .gg-body { padding: 0 8px 8px; gap: 8px; }
        .gg-scm-resizer { bottom: 8px; }
        .gg-body { --gg-body-scm-width: 230px; }
        .gg-inline-grid { grid-template-columns: minmax(0, 1fr); gap: 14px; }
        .gg-diff-layout { grid-template-columns: minmax(0, 1fr); }
        .gg-row-date, .gg-col-date { display: none; }
        .gg-list-head, .gg-row { grid-template-columns: var(--gg-lane-width) minmax(0, 1fr) minmax(72px, 80px); }
      }
      @media (max-width: 760px) {
        .gg-body { --gg-body-scm-width: 200px; }
        .gg-toolbar { gap: 6px; padding: 7px 10px; }
        .gg-select { min-width: 120px; max-width: 170px; }
        .gg-search { flex-basis: 140px; min-width: 120px; }
        .gg-tool-label { display: none; }
      }
      @media (max-width: 560px) {
        .gg-header { flex-wrap: wrap; gap: 6px 8px; padding: 8px 12px; }
        .gg-header > :is(.gg-title-icon, .gg-title-block, .gg-icon-button) { order: -1; }
        .gg-title-block { flex: 1 1 calc(100% - 74px); }
        .gg-analysis-footer { flex-direction: column; align-items: stretch; }
        .gg-analysis-actions { justify-content: flex-end; }
      }
      @media (prefers-reduced-motion: reduce) {
        .gg-spinner, .gg-ai-spinner, .gg-skeleton-bar, .gg-skeleton-box { animation: none; }
        .gg-ref-chip[data-current="true"]::after { animation: none; }
        .gg-toast, .gg-toast[data-leaving="true"] { animation: none; }
        .gg-repo-copy { transition: none; }
        .gg-scm-shell, .gg-scm { transition: none; }
        .gg-scm-resizer::after { transition-duration: 0s; }
        .gg-scm-repos, .gg-scm-repos-head, .gg-scm-repos-body,
        .gg-scm-worktree-count, .gg-scm-worktree-conversation { transition: none; }
      }
    `

    function ToolButton({
      icon, label, onClick, disabled = false, active = false, primary = false, danger = false, children,
      buttonRef, expanded, controls,
    }) {
      return h('button', {
        type: 'button',
        className: classNames('gg-tool', primary && 'primary', danger && 'danger'),
        'data-active': active ? 'true' : undefined,
        title: label,
        'aria-label': label,
        'aria-expanded': expanded,
        'aria-controls': controls,
        ref: buttonRef,
        disabled,
        onClick,
      }, icon === undefined ? null : h(Icon, { name: icon, size: 15 }), children)
    }

    let branchComboSeq = 0

    function renderHighlightedText(text, indices) {
      if (!Array.isArray(indices) || indices.length === 0) return text
      const matched = new Set(indices)
      const parts = []
      let start = 0
      let inMatch = false
      for (let index = 0; index <= text.length; index += 1) {
        const nextMatch = index < text.length && matched.has(index)
        if (index === text.length || nextMatch !== inMatch) {
          if (index > start) {
            const chunk = text.slice(start, index)
            parts.push(inMatch
              ? h('mark', { key: `${start}-${index}`, className: 'gg-combo-match' }, chunk)
              : chunk)
          }
          start = index
          inMatch = nextMatch
        }
      }
      if (parts.length === 1) return parts[0]
      return h(Fragment, null, parts)
    }

    const REF_FILTER_ICONS = {
      all: 'branch',
      local: 'branch',
      remote: 'remote',
      tag: 'tag',
      head: 'dot',
      commit: 'git',
    }

    /**
     * Searchable multi-select branch/ref filter. The closed field summarizes
     * the selection; focusing clears it into a search input while the dropdown
     * lists fuzzy matches grouped by local / remote / tag with full keyboard
     * navigation. Selecting an option toggles it and keeps the menu open so
     * several refs can be picked in a row.
     */
    function BranchCombobox({
      prefix, ariaLabel, value, displayLabel, options, placeholder, emptyLabel, onChange,
      navItems = [], hintLabel = '', doneLabel = '', allLabel = '', selectedTemplate = '{count}',
    }) {
      const [open, setOpen] = useState(false)
      const [query, setQuery] = useState('')
      const [activeIndex, setActiveIndex] = useState(0)
      const [activeNav, setActiveNav] = useState(navItems[0]?.key ?? 'all')
      const rootRef = useRef(null)
      const inputRef = useRef(null)
      const listRef = useRef(null)
      const groupRefs = useRef(new Map())
      const listIdRef = useRef(null)
      if (listIdRef.current === null) {
        branchComboSeq += 1
        listIdRef.current = `gg-branch-combo-${branchComboSeq}`
      }
      const listId = listIdRef.current
      const trimmed = query.trim()
      const selectedValues = (Array.isArray(value) ? value : [])
        .filter((item) => typeof item === 'string' && item !== '' && item !== 'all')
      const selectedSet = new Set(selectedValues)
      const isSelected = (option) => option.value === 'all'
        ? selectedValues.length === 0
        : selectedSet.has(option.value)
      const navForOption = (option) => {
        if (option === undefined || option === null) return navItems[0]?.key ?? 'all'
        const match = navItems.find((item) => item.group !== null && item.group !== undefined && item.group === option.group)
        return match?.key ?? navItems[0]?.key ?? 'all'
      }

      const entries = useMemo(() => {
        const source = options.map((option, index) => ({ option, order: index }))
        if (trimmed === '') {
          return source.map((entry) => ({ ...entry, score: 0, indices: [] }))
        }
        const matches = []
        for (const entry of source) {
          let match = fuzzyMatch(trimmed, entry.option.label)
          let indices = match?.indices ?? []
          if (match === null && entry.option.searchText) {
            const alternate = fuzzyMatch(trimmed, entry.option.searchText)
            if (alternate !== null) {
              match = { score: alternate.score - 60, indices: [] }
              indices = []
            }
          }
          if (match === null) continue
          matches.push({ ...entry, score: match.score, indices })
        }
        matches.sort((left, right) => right.score - left.score || left.order - right.order)
        return matches
      }, [options, trimmed])

      const groupCounts = useMemo(() => {
        const counts = new Map()
        for (const option of options) {
          if (option.group === null || option.group === undefined) continue
          counts.set(option.group, (counts.get(option.group) ?? 0) + 1)
        }
        return counts
      }, [options])

      const active = entries.length === 0 ? -1 : Math.min(Math.max(activeIndex, 0), entries.length - 1)
      const activeEntry = active === -1 ? null : entries[active]

      useEffect(() => {
        if (!open) return
        setActiveNav(navForOption(activeEntry?.option))
      }, [open, active, entries])

      useEffect(() => {
        if (open) return
        if (document.activeElement === inputRef.current) inputRef.current?.select()
      }, [open, value])

      useEffect(() => {
        if (!open) return
        const node = listRef.current?.querySelector('[data-active="true"]')
        node?.scrollIntoView({ block: 'nearest' })
      }, [open, active, trimmed])

      useEffect(() => {
        if (!open) return undefined
        const onPointerDown = (event) => {
          if (rootRef.current !== null && !rootRef.current.contains(event.target)) {
            setOpen(false)
            setQuery('')
          }
        }
        // Capture phase: the dialog stops mousedown propagation at its shell,
        // which would otherwise hide outside clicks from this listener.
        document.addEventListener('pointerdown', onPointerDown, true)
        return () => document.removeEventListener('pointerdown', onPointerDown, true)
      }, [open])

      const openList = () => {
        const selectedIndex = options.findIndex((option) => isSelected(option))
        setQuery('')
        setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0)
        setActiveNav(navForOption(options[selectedIndex >= 0 ? selectedIndex : 0]))
        setOpen(true)
      }

      const closeList = () => {
        setOpen(false)
        setQuery('')
        setActiveIndex(0)
        setActiveNav(navItems[0]?.key ?? 'all')
      }

      const scrollToNav = (item) => {
        const list = listRef.current
        if (list === null) return
        if (item.group === null || item.group === undefined) {
          list.scrollTo({ top: 0, behavior: 'smooth' })
          return
        }
        const node = groupRefs.current.get(item.group)
        if (node === undefined) return
        const listRect = list.getBoundingClientRect()
        const nodeRect = node.getBoundingClientRect()
        const top = list.scrollTop + nodeRect.top - listRect.top
        list.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
      }

      const jumpToNav = (item) => {
        const hasGroup = item.group === null || item.group === undefined
          || options.some((option) => option.group === item.group)
        if (!hasGroup) return
        setActiveNav(item.key)
        if (trimmed !== '') {
          const firstIndex = item.group === null || item.group === undefined
            ? options.findIndex((option) => option.value === 'all')
            : options.findIndex((option) => option.group === item.group)
          setQuery('')
          setActiveIndex(firstIndex >= 0 ? firstIndex : 0)
          window.requestAnimationFrame(() => window.requestAnimationFrame(() => scrollToNav(item)))
          return
        }
        scrollToNav(item)
      }

      const choose = (option) => {
        if (option.value === 'all') {
          if (selectedValues.length > 0) onChange([])
          return
        }
        const next = selectedSet.has(option.value)
          ? selectedValues.filter((item) => item !== option.value)
          : [...selectedValues, option.value]
        onChange(next)
      }

      const moveActive = (delta) => {
        if (entries.length === 0) return
        setActiveIndex(Math.min(entries.length - 1, Math.max(0, active + delta)))
      }

      const onKeyDown = (event) => {
        if (event.key === 'ArrowDown') {
          event.preventDefault()
          if (!open) openList()
          else moveActive(1)
        } else if (event.key === 'ArrowUp') {
          event.preventDefault()
          if (!open) openList()
          else moveActive(-1)
        } else if (event.key === 'Enter') {
          if (!open) {
            event.preventDefault()
            openList()
            return
          }
          event.preventDefault()
          if (activeEntry !== null) choose(activeEntry.option)
        } else if (event.key === 'Escape') {
          if (open) {
            event.preventDefault()
            event.stopPropagation()
            closeList()
          }
        } else if (event.key === 'Tab') {
          if (open) closeList()
        }
      }

      const renderOption = (entry, index) => {
        const option = entry.option
        const selected = isSelected(option)
        const kind = option.kind ?? (option.value === 'all' ? 'all' : (option.group ?? 'local'))
        return h('div', {
          key: option.value,
          id: `${listId}-option-${index}`,
          role: 'option',
          'aria-selected': selected,
          className: 'gg-combo-option',
          'data-kind': kind,
          'data-active': index === active ? 'true' : undefined,
          'data-selected': selected ? 'true' : undefined,
          title: option.title ?? option.label,
          onMouseDown: (event) => event.preventDefault(),
          onMouseEnter: () => { if (active !== index) setActiveIndex(index) },
          onClick: () => choose(option),
        },
        h('span', { className: 'gg-combo-option-icon', 'aria-hidden': true },
          h(Icon, { name: REF_FILTER_ICONS[kind] ?? 'branch', size: 13 })),
        h('span', { className: 'gg-combo-option-label' },
          renderHighlightedText(option.label, entry.indices)),
        kind !== 'all' && option.kindLabel
          ? h('span', { className: 'gg-combo-option-kind' }, option.kindLabel)
          : null,
        h('span', { className: 'gg-combo-option-check', 'aria-hidden': true },
          selected ? h(Icon, { name: 'check', size: 12 }) : null))
      }

      const renderGroupHeader = (group, groupLabel, index) => {
        const groupOption = options.find((option) => option.group === group)
        const kind = groupOption?.kind ?? group
        return h('div', {
          key: `group-${group}-${index}`,
          className: 'gg-combo-group',
          'data-kind': kind,
          role: 'presentation',
          ref: (node) => {
            if (node !== null) groupRefs.current.set(group, node)
            else groupRefs.current.delete(group)
          },
        },
        h('span', { className: 'gg-combo-group-icon', 'aria-hidden': true },
          h(Icon, { name: REF_FILTER_ICONS[kind] ?? 'branch', size: 12 })),
        h('span', { className: 'gg-combo-group-label' }, groupLabel),
        h('span', { className: 'gg-combo-group-count' }, String(groupCounts.get(group) ?? 0)))
      }

      const rendered = []
      if (trimmed === '') {
        let previousGroup = null
        entries.forEach((entry, index) => {
          const group = entry.option.group ?? null
          if (group !== null && group !== previousGroup) {
            if (previousGroup === null) {
              rendered.push(h('div', { key: `divider-${index}`, className: 'gg-combo-divider', role: 'presentation' }))
            }
            rendered.push(renderGroupHeader(group, entry.option.groupLabel ?? group, index))
          }
          previousGroup = group
          rendered.push(renderOption(entry, index))
        })
      } else {
        entries.forEach((entry, index) => {
          rendered.push(renderOption(entry, index))
        })
      }

      const footerInfo = selectedValues.length === 0
        ? [hintLabel, allLabel].filter(Boolean).join(' · ')
        : [hintLabel, selectedTemplate.replace('{count}', String(selectedValues.length))].filter(Boolean).join(' · ')

      return h('div', { className: 'gg-branch-picker' },
        prefix ? h('span', { className: 'gg-branch-picker-label' }, prefix) : null,
        h('div', { ref: rootRef, className: 'gg-combo' },
          h('span', { className: 'gg-select-wrap' },
            h('input', {
              ref: inputRef,
              type: 'text',
              className: 'gg-select gg-combo-input',
              role: 'combobox',
              value: open ? query : displayLabel,
              placeholder,
              title: open ? undefined : displayLabel,
              'aria-label': ariaLabel,
              'aria-expanded': open,
              'aria-controls': open ? listId : undefined,
              'aria-autocomplete': 'list',
              'aria-activedescendant': open && activeEntry !== null ? `${listId}-option-${active}` : undefined,
              autoComplete: 'off',
              spellCheck: false,
              onFocus: () => { if (!open) openList() },
              onClick: () => { if (!open) openList() },
              onChange: (event) => {
                if (!open) setOpen(true)
                setQuery(event.target.value)
                setActiveIndex(0)
              },
              onKeyDown,
            }),
            h(Icon, { name: 'chevron', size: 13, className: 'gg-select-caret' })),
          open
            ? h('div', { className: 'gg-combo-popover' },
              h('div', { className: 'gg-combo-body' },
                navItems.length === 0
                  ? null
                  : h('div', {
                    className: 'gg-branch-menu-nav',
                    role: 'navigation',
                    'aria-label': ariaLabel,
                  }, navItems.map((item) => {
                    const hasGroup = item.group === null || item.group === undefined
                      || options.some((option) => option.group === item.group)
                    const kind = item.kind ?? item.key
                    return h('button', {
                      key: item.key,
                      type: 'button',
                      className: 'gg-branch-menu-item',
                      'data-kind': kind,
                      'data-active': activeNav === item.key ? 'true' : undefined,
                      disabled: !hasGroup,
                      title: item.label,
                      onMouseDown: (event) => event.preventDefault(),
                      onClick: () => jumpToNav(item),
                    },
                    h('span', { className: 'gg-branch-menu-icon', 'aria-hidden': true },
                      h(Icon, { name: REF_FILTER_ICONS[kind] ?? 'branch', size: 13 })),
                    h('span', { className: 'gg-branch-menu-item-label' }, item.label),
                    typeof item.count === 'number'
                      ? h('span', { className: 'gg-branch-menu-count' }, String(item.count))
                      : null)
                  })),
                h('div', {
                  ref: listRef,
                  id: listId,
                  className: 'gg-combo-list',
                  role: 'listbox',
                  'aria-label': ariaLabel,
                  'aria-multiselectable': 'true',
                  onMouseDown: (event) => event.preventDefault(),
                }, entries.length === 0
                  ? h('div', { className: 'gg-combo-empty' }, emptyLabel)
                  : rendered)),
              h('div', { className: 'gg-combo-footer' },
                h('span', { className: 'gg-combo-footer-info' }, footerInfo),
                doneLabel === ''
                  ? null
                  : h('button', {
                    type: 'button',
                    className: 'gg-combo-footer-done',
                    onMouseDown: (event) => event.preventDefault(),
                    onClick: closeList,
                  }, doneLabel)))
            : null))
    }

    function RefChips({ refs, max = 4, onRefClick, onRefContextMenu, color }) {
      if (!refs || refs.length === 0) return null
      const chips = groupRefChips(refs)
      const visible = chips.slice(0, max)
      return h('span', { className: 'gg-ref-chips' },
        visible.map((chip, index) => {
          const ref = chip.ref
          const label = ref.displayName ?? ref.name
          const chipColor = color ?? refColor(ref)
          const style = {
            '--gg-ref-color': chipColor,
            ...(onRefClick === undefined ? {} : { cursor: 'pointer' }),
          }
          if (chip.remotes !== undefined) {
            const remoteTitle = chip.remotes
              .map(({ ref: remote }) => remote.full ?? remote.displayName ?? remote.name)
              .join(' · ')
            return h('span', {
              key: `pair:${ref.type}:${ref.name}:${index}`,
              className: 'gg-ref-chip gg-ref-chip-pair',
              'data-type': ref.type,
              'data-current': ref.current === true ? 'true' : undefined,
              title: `${ref.full ?? label} · ${remoteTitle}`,
              onClick: onRefClick === undefined ? undefined : (event) => {
                event.stopPropagation()
                onRefClick(ref)
              },
              onContextMenu: onRefContextMenu === undefined ? undefined : (event) => {
                event.stopPropagation()
                onRefContextMenu(event, ref)
              },
              style,
            },
            ref.worktree === true
              ? h(WorktreeIcon, { size: 11, className: 'gg-ref-chip-icon' })
              : h(RefIcon, { kind: 'branch' }),
            h('span', { className: 'gg-ref-label gg-ref-chip-pair-local' }, label),
            chip.remotes.map(({ ref: remote, remoteName }, remoteIndex) => h(Fragment, {
              key: `remote:${remote.full ?? remote.name}:${remoteIndex}`,
            },
              h('span', { className: 'gg-ref-chip-sep', 'aria-hidden': true }),
              h('span', {
                className: 'gg-ref-chip-remote',
                title: remote.full ?? remoteName,
                onClick: onRefClick === undefined ? undefined : (event) => {
                  event.stopPropagation()
                  onRefClick(remote)
                },
                onContextMenu: onRefContextMenu === undefined ? undefined : (event) => {
                  event.stopPropagation()
                  onRefContextMenu(event, remote)
                },
              }, remoteName))))
          }
          return h('span', {
            key: `${ref.type}:${ref.name}:${index}`,
            className: 'gg-ref-chip',
            'data-type': ref.type,
            'data-current': ref.current === true ? 'true' : undefined,
            title: ref.full ?? label,
            onClick: onRefClick === undefined ? undefined : (event) => {
              event.stopPropagation()
              onRefClick(ref)
            },
            onContextMenu: onRefContextMenu === undefined ? undefined : (event) => {
              event.stopPropagation()
              onRefContextMenu(event, ref)
            },
            style,
          },
          ref.worktree === true
            ? h(WorktreeIcon, { size: 11, className: 'gg-ref-chip-icon' })
            : h(RefIcon, { kind: ref.type === 'tag' ? 'tagLine' : 'branch' }),
          h('span', { className: 'gg-ref-label' }, label))
        }),
        chips.length > max ? h('span', {
          className: 'gg-ref-chip',
          'data-type': 'other',
          title: chips.slice(max).map((chip) => {
            const label = chip.ref.displayName ?? chip.ref.name
            return chip.remotes === undefined
              ? label
              : `${label} | ${chip.remotes.map((item) => item.remoteName).join(' | ')}`
          }).join(', '),
        }, `+${chips.length - max}`) : null,
      )
    }

    /**
     * Resolve a `%D` decoration against the complete ref list. Git's decoration
     * text drops the `refs/heads/` and `refs/remotes/` prefixes, so a local
     * branch named `feature/x` is otherwise indistinguishable from a remote.
     */
    function resolveDecoration(ref, knownRefs) {
      if (ref.type === 'head') {
        if (ref.name === 'HEAD') return { name: 'HEAD', displayName: 'HEAD', type: 'head', full: 'HEAD' }
        const local = knownRefs.find((item) => item.type === 'local' && (item.shortName === ref.name || item.name === ref.name))
        return local === undefined
          ? { name: ref.name, displayName: ref.name, type: 'local', full: `refs/heads/${ref.name}` }
          : { name: local.shortName || ref.name, displayName: local.shortName || ref.name, type: 'local', full: local.full, oid: local.oid, shortName: local.shortName, current: local.current === true }
      }
      if (ref.type === 'tag') {
        const tag = knownRefs.find((item) => item.type === 'tag' && (item.shortName === ref.name || item.name === ref.name))
        return {
          name: ref.name,
          displayName: tag?.shortName ?? ref.name,
          type: 'tag',
          full: tag?.full ?? `refs/tags/${ref.name}`,
          oid: tag?.oid,
          shortName: tag?.shortName,
        }
      }
      const local = knownRefs.find((item) => item.type === 'local' && (item.shortName === ref.name || item.name === ref.name))
      if (local !== undefined) {
        return {
          name: local.shortName || ref.name,
          displayName: local.shortName || ref.name,
          type: 'local',
          full: local.full,
          oid: local.oid,
          shortName: local.shortName,
          current: local.current === true,
        }
      }
      const remote = knownRefs.find((item) => item.type === 'remote' && (item.shortName === ref.name || item.name === ref.name))
      if (remote !== undefined) {
        return {
          name: remote.shortName || ref.name,
          displayName: displayRefName(remote, knownRefs),
          type: 'remote',
          full: remote.full,
          oid: remote.oid,
          shortName: remote.shortName,
        }
      }
      // `refs/remotes/<remote>/HEAD` is skipped from the overview ref list,
      // but still shows up in `%D`; recognise it by its remote prefix so the
      // remote-branch visibility toggle covers it too.
      const rawName = String(ref.name ?? '')
      const slash = rawName.indexOf('/')
      if (slash > 0) {
        const prefix = rawName.slice(0, slash)
        const isRemotePrefix = knownRefs.some((item) => {
          if (item.type !== 'remote') return false
          const remoteName = String(item.shortName ?? item.name ?? '')
          return remoteName.startsWith(`${prefix}/`)
        })
        if (isRemotePrefix) {
          return { name: rawName, displayName: rawName, type: 'remote', full: `refs/remotes/${rawName}` }
        }
      }
      return { name: ref.name, displayName: ref.name, type: 'ref', full: null }
    }

    function resolveDecorations(refs, knownRefs) {
      if (!Array.isArray(refs)) return []
      return refs
        .map((ref) => resolveDecoration(ref, knownRefs))
        // `refs/remotes/<remote>/HEAD` is a symbolic pointer, not a branch.
        // It is already omitted from the overview ref list; hide it from the
        // graph decorations too so it does not sit next to the merged chip.
        .filter((ref) => !(ref.type === 'remote' && remoteRefParts(ref)?.branchName === 'HEAD'))
    }

    function Menu({ x, y, items, onClose }) {
      const width = 260
      const estimatedHeight = Math.min(480, items.length * 32 + 12)
      const left = Math.max(8, Math.min(x, (window.innerWidth || 1200) - width - 8))
      const top = Math.max(8, Math.min(y, (window.innerHeight || 800) - estimatedHeight - 8))
      const menuRef = useRef(null)

      useEffect(() => {
        menuRef.current?.querySelector('button:not([disabled])')?.focus()
        const onKey = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            onClose()
          }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [onClose])

      return h(Fragment, null,
        h('div', { className: 'gg-menu-backdrop', onMouseDown: onClose, onContextMenu: (event) => event.preventDefault() }),
        h('div', {
          ref: menuRef,
          className: 'gg-menu',
          role: 'menu',
          style: { left: `${left}px`, top: `${top}px` },
          onMouseDown: (event) => event.stopPropagation(),
        }, items.map((item, index) => {
          if (item.kind === 'sep') return h('div', { key: `sep-${index}`, className: 'gg-menu-sep' })
          if (item.kind === 'head') {
            return h('div', { key: `head-${index}`, className: 'gg-menu-head' }, item.label)
          }
          return h('button', {
            key: item.id ?? `item-${index}`,
            type: 'button',
            role: 'menuitem',
            className: classNames('gg-menu-item', item.danger && 'danger'),
            disabled: item.disabled === true,
            title: item.title,
            onClick: () => {
              onClose()
              item.onClick?.()
            },
          },
          item.icon === undefined ? null : h(Icon, { name: item.icon, size: 14 }),
          h('span', { className: 'gg-menu-label' }, item.label),
          item.shortcut === undefined ? null : h('span', { className: 'gg-hash' }, item.shortcut))
        })),
      )
    }

    const TOAST_VISIBLE_MS = 4000
    const TOAST_EXIT_MS = 220

    function ToastItem({ toast, onDismiss }) {
      const [leaving, setLeaving] = useState(false)
      useEffect(() => {
        let removeTimer
        const exitTimer = window.setTimeout(() => {
          setLeaving(true)
          removeTimer = window.setTimeout(() => onDismiss(toast.id), TOAST_EXIT_MS)
        }, TOAST_VISIBLE_MS)
        return () => {
          window.clearTimeout(exitTimer)
          window.clearTimeout(removeTimer)
        }
      }, [toast.id, onDismiss])
      return h('div', {
        className: classNames('gg-toast', toast.kind === 'error' && 'error', toast.kind === 'success' && 'success'),
        'data-leaving': leaving ? 'true' : undefined,
      }, toast.text)
    }

    function ToastStack({ toasts, onDismiss }) {
      if (toasts.length === 0) return null
      return h('div', { className: 'gg-toast-wrap', role: 'status', 'aria-live': 'polite' },
        toasts.map((toast) => h(ToastItem, { key: toast.id, toast, onDismiss })))
    }

    function PromptDialog({
      title, body, label, placeholder, initial = '', confirmLabel, danger = false, busy = false,
      onCancel, onConfirm, children,
    }) {
      const t = useLocale()
      const [value, setValue] = useState(initial)
      const inputRef = useRef(null)

      useEffect(() => {
        const input = inputRef.current
        if (input === null) return
        input.focus()
        input.select?.()
      }, [])

      const submit = (event) => {
        event.preventDefault()
        if (busy || value.trim() === '') return
        onConfirm(value.trim())
      }

      return h('div', {
        className: 'gg-modal-backdrop',
        onMouseDown: (event) => {
          if (event.target === event.currentTarget && !busy) onCancel()
        },
      }, h('form', {
        className: 'gg-modal',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': title,
        onSubmit: submit,
        onMouseDown: (event) => event.stopPropagation(),
      },
        h('div', { className: 'gg-modal-title' }, title),
        body === undefined ? null : h('div', { className: 'gg-modal-body' }, body),
        h('div', { className: 'gg-field' },
          h('label', { htmlFor: 'gg-prompt-input' }, label),
          h('input', {
            id: 'gg-prompt-input',
            ref: inputRef,
            value,
            placeholder,
            onChange: (event) => setValue(event.target.value),
            spellCheck: false,
            autoComplete: 'off',
          })),
        children,
        h('div', { className: 'gg-modal-actions' },
          h('button', { type: 'button', className: 'gg-btn', onClick: onCancel, disabled: busy }, t('cancel')),
          h('button', {
            type: 'submit',
            className: classNames('gg-btn', danger ? 'danger' : 'primary'),
            disabled: busy || value.trim() === '',
          }, confirmLabel ?? t('confirm')))),
      )
    }

    function DeleteWorktreeDialogBody({ path, branch, workspace, t }) {
      return h('div', { className: 'gg-worktree-delete' },
        h('p', { className: 'gg-worktree-delete-lead' }, t('deleteWorktreeLead')),
        h('div', { className: 'gg-worktree-delete-card' },
          h('div', { className: 'gg-worktree-delete-row' },
            h('span', { className: 'gg-worktree-delete-label' }, t('deleteWorktreePath')),
            h('span', { className: 'gg-worktree-delete-path', title: path }, path)),
          h('div', { className: 'gg-worktree-delete-row' },
            h('span', { className: 'gg-worktree-delete-label' }, t('deleteWorktreeBranch')),
            h('span', { className: 'gg-worktree-delete-value' },
              h('code', { className: 'gg-worktree-delete-branch', title: branch }, branch)))),
        h('div', { className: 'gg-worktree-delete-effects' },
          h('div', { className: 'gg-worktree-delete-effect remove' },
            h(Icon, { name: 'trash', size: 13, className: 'gg-worktree-delete-effect-icon' }),
            h('span', null,
              h('strong', null, t('deleteWorktreeRemove')),
              t('deleteWorktreeRemoveValue'))),
          h('div', { className: 'gg-worktree-delete-effect keep' },
            h(Icon, { name: 'check', size: 13, className: 'gg-worktree-delete-effect-icon' }),
            h('span', null,
              h('strong', null, t('deleteWorktreeKeep')),
              t('deleteWorktreeKeepValue', { branch })))),
        workspace
          ? h('div', { className: 'gg-worktree-delete-notice warn' },
            h(Icon, { name: 'alert', size: 13 }),
            h('span', null, t('deleteWorktreeWorkspaceNote')))
          : null,
        h('div', { className: 'gg-worktree-delete-notice danger' },
          h(Icon, { name: 'alert', size: 13 }),
          h('span', null, t('deleteWorktreeIrreversible'))))
    }

    function ConfirmDialog({
      title, body, bodyClassName = '', confirmLabel, danger = false, busy = false, requireCheck = false, checkLabel,
      onCancel, onConfirm,
    }) {
      const t = useLocale()
      const [checked, setChecked] = useState(!requireCheck)

      useEffect(() => {
        setChecked(!requireCheck)
      }, [requireCheck])

      useEffect(() => {
        const onKey = (event) => {
          if (event.key === 'Escape' && !busy) onCancel()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [busy, onCancel])

      return h('div', {
        className: 'gg-modal-backdrop',
        onMouseDown: (event) => {
          if (event.target === event.currentTarget && !busy) onCancel()
        },
      }, h('div', {
        className: 'gg-modal',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': title,
        onMouseDown: (event) => event.stopPropagation(),
      },
        h('div', { className: 'gg-modal-title' }, title),
        h('div', { className: classNames('gg-modal-body', bodyClassName) }, body),
        requireCheck ? h('label', { className: 'gg-check-line' },
          h('input', { type: 'checkbox', checked, onChange: (event) => setChecked(event.target.checked) }),
          h('span', null, checkLabel ?? t('danger'))) : null,
        h('div', { className: 'gg-modal-actions' },
          h('button', { type: 'button', className: 'gg-btn', onClick: onCancel, disabled: busy }, t('cancel')),
          h('button', {
            type: 'button',
            className: classNames('gg-btn', danger ? 'danger' : 'primary'),
            disabled: busy || !checked,
            autoFocus: true,
            onClick: onConfirm,
          }, confirmLabel ?? t('confirm')))),
      )
    }

    function WorktreeSessionsDialog({ item, sessions, currentSessionId, onClose, onOpen }) {
      const t = useLocale()
      const modalRef = useRef(null)
      const closeRef = useRef(onClose)
      closeRef.current = onClose

      useEffect(() => {
        modalRef.current?.focus()
        const onKey = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            closeRef.current?.()
          }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [])

      const list = Array.isArray(sessions) ? sessions : []
      const worktreeName = item?.branch || item?.name || t('worktree')
      const subtitle = [worktreeName, item?.path].filter(Boolean).join(' · ')
      const metaRows = (session) => {
        const rows = []
        const sessionId = typeof session?.sessionId === 'string' ? session.sessionId : ''
        if (sessionId !== '') rows.push([t('sessionId'), sessionId, 'gg-session-mono'])
        const created = formatSessionCreatedAt(session?.createdAt)
        if (created !== '') rows.push([t('sessionCreatedAt'), created, ''])
        if (typeof session?.cwd === 'string' && session.cwd !== '') {
          rows.push([t('sessionCwd'), session.cwd, 'gg-session-mono'])
        }
        const boundBy = session?.boundBy
        const kinds = []
        if (boundBy?.workingDirectory === true) kinds.push(t('sessionBindingWorkdir'))
        if (boundBy?.creation === true) kinds.push(t('sessionBindingCreation'))
        if (kinds.length > 0) rows.push([t('sessionBinding'), kinds.join(' · '), ''])
        return rows
      }

      return h('div', {
        className: 'gg-modal-backdrop',
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) onClose()
        },
      }, h('div', {
        ref: modalRef,
        className: 'gg-modal gg-sessions-modal',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'gg-sessions-title',
        tabIndex: -1,
        onMouseDown: (event) => event.stopPropagation(),
      },
      h('div', { className: 'gg-sessions-head' },
        h('span', { className: 'gg-sessions-mark', 'aria-hidden': true },
          h(Icon, { name: 'conversation', size: 15 })),
        h('div', { className: 'gg-sessions-headtext' },
          h('div', { id: 'gg-sessions-title', className: 'gg-modal-title' }, t('chooseWorktreeConversation')),
          subtitle === '' ? null : h('div', { className: 'gg-sessions-sub', title: subtitle }, subtitle)),
        h('button', {
          type: 'button',
          className: 'gg-diff-close',
          title: t('close'),
          'aria-label': t('close'),
          onClick: onClose,
        }, h(Icon, { name: 'close', size: 14 }))),
      h('div', { className: 'gg-sessions-list' },
        list.map((session) => {
          const sessionId = typeof session?.sessionId === 'string' ? session.sessionId : ''
          const title = worktreeSessionLabel(session)
          const isCurrent = sessionId !== '' && sessionId === currentSessionId
          return h('button', {
            key: sessionId,
            type: 'button',
            className: 'gg-session-card',
            'data-current': isCurrent ? 'true' : undefined,
            title: sessionId === '' ? title : `${title} · ${sessionId}`,
            disabled: sessionId === '',
            onClick: () => onOpen?.(sessionId),
          },
          h('span', { className: 'gg-session-card-head' },
            h(Icon, { name: 'conversation', size: 14, className: 'gg-session-card-icon' }),
            h('span', { className: 'gg-session-card-title' }, title),
            isCurrent
              ? h('span', { className: 'gg-session-card-badge' }, t('worktreeHere'))
              : null,
            session?.live === true
              ? h('span', { className: 'gg-session-card-badge', 'data-kind': 'live' }, t('sessionLive'))
              : null,
            h('span', { className: 'gg-session-card-open' },
              t('sessionOpen'),
              h(Icon, { name: 'external', size: 12 }))),
          h('span', { className: 'gg-session-meta' },
            metaRows(session).map(([label, value, extra], index) => h(Fragment, { key: `${label}-${index}` },
              h('span', { className: 'gg-session-meta-label' }, label),
              h('span', {
                className: extra === '' ? 'gg-session-meta-value' : `gg-session-meta-value ${extra}`,
                title: value,
              }, value)))))
        })),
      h('div', { className: 'gg-sessions-foot' },
        h('button', { type: 'button', className: 'gg-btn', onClick: onClose }, t('close')))))
    }

    function AnalysisDialog({ loading, error, result, stale, target, onClose, onRetry, onViewFile }) {
      const t = useLocale()
      const modalRef = useRef(null)

      useEffect(() => {
        modalRef.current?.focus()
      }, [loading])

      const confidenceLabel = (confidence) => {
        if (confidence === 'high') return t('aiConfidenceHigh')
        if (confidence === 'low') return t('aiConfidenceLow')
        return t('aiConfidenceMedium')
      }

      const analysis = result?.analysis ?? null
      const coverage = result?.coverage ?? null
      const coverageWarnings = []
      if (coverage?.fileListTruncated) {
        coverageWarnings.push(t('aiFileListTruncated', { count: coverage.fileListIncluded }))
      }
      if ((coverage?.diffsOmitted ?? 0) > 0) {
        coverageWarnings.push(t('aiDiffsOmitted', { count: coverage.diffsOmitted }))
      }
      if (coverage?.diffTruncated) {
        coverageWarnings.push(t('aiDiffTruncated'))
      }
      const limitLines = [...(analysis?.limits ?? []), ...coverageWarnings]
      const modelLabel = result === null
        ? ''
        : [result.provider, result.model].filter(Boolean).join(' / ')
      const meta = result === null
        ? ''
        : [
          t('aiSubtitle', {
            count: result.coverage?.changedFiles ?? result.counts?.total ?? 0,
            model: modelLabel,
          }),
          result.analyzedAt ? formatDate(result.analyzedAt, false) : '',
        ].filter(Boolean).join(' · ')
      const targetText = target === null || target === undefined
        ? ''
        : [
          t('worktree'),
          target.current ? t('worktreeCurrent') : '',
          target.label,
          target.path,
        ].filter(Boolean).join(' · ')

      const section = (title, count, content) => h('section', { className: 'gg-analysis-section' },
        h('div', { className: 'gg-analysis-section-title' },
          h('span', null, title),
          count === undefined ? null : h('span', { className: 'gg-count-badge' }, String(count))),
        content)

      let body = null
      if (loading) {
        body = h('div', { className: 'gg-analysis-loading', role: 'status', 'aria-live': 'polite' },
          h('div', { className: 'gg-spinner' }),
          h('strong', null, t('aiLoadingTitle')),
          h('span', null, t('aiLoadingBody')))
      } else if (error !== null) {
        body = h('div', { className: 'gg-analysis-error', role: 'alert' }, error)
      } else if (result !== null) {
        const featureCards = (analysis?.features ?? []).map((feature, index) => h('article', {
          key: `feature-${index}`,
          className: 'gg-analysis-feature',
        },
        h('div', { className: 'gg-analysis-feature-head' },
          h('div', { className: 'gg-analysis-feature-name' }, feature.name),
          h('span', {
            className: 'gg-analysis-confidence',
            'data-confidence': feature.confidence,
            title: t('aiConfidence'),
          }, confidenceLabel(feature.confidence))),
        feature.change === '' ? null : h('p', { className: 'gg-analysis-feature-change' }, feature.change),
        feature.files.length === 0 ? null : h('div', { className: 'gg-analysis-files' },
          feature.files.map((file) => h('button', {
            key: file,
            type: 'button',
            className: 'gg-analysis-file',
            title: t('aiViewFileHint', { file }),
            disabled: typeof onViewFile !== 'function',
            onClick: () => onViewFile?.(file),
          }, h('span', null, file))))))

        const features = featureCards.length > 0
          ? featureCards
          : h('p', { className: 'gg-analysis-summary' }, t('aiNoFeatures'))

        body = h(Fragment, null,
          stale ? h('div', { className: 'gg-analysis-warning', role: 'status' }, t('aiStale')) : null,
          analysis?.summary
            ? section(t('aiSummary'), undefined, h('p', { className: 'gg-analysis-summary' }, analysis.summary))
            : null,
          analysis === null ? h(Fragment, null,
            h('div', { className: 'gg-analysis-warning' }, t('aiUnstructured')),
            h('pre', { className: 'gg-analysis-raw' }, result.raw ?? '')) : null,
          analysis === null ? null : section(t('aiFeatures'), analysis.features.length, features),
          analysis?.otherChanges?.length > 0
            ? section(t('aiOtherChanges'), analysis.otherChanges.length,
              h('ul', { className: 'gg-analysis-list' },
                analysis.otherChanges.map((item, index) => h('li', { key: `other-${index}` }, item))))
            : null,
          limitLines.length > 0
            ? section(t('aiLimits'), limitLines.length,
              h('div', { className: 'gg-analysis-warning' },
                h('ul', { className: 'gg-analysis-list' },
                  limitLines.map((item, index) => h('li', { key: `limit-${index}` }, item)))))
            : null)
      }

      const footerButtons = []
      if (loading) {
        footerButtons.push(h('button', {
          key: 'cancel',
          type: 'button',
          className: 'gg-btn',
          onClick: onClose,
        }, t('cancel')))
      } else {
        footerButtons.push(h('button', {
          key: 'close',
          type: 'button',
          className: 'gg-btn',
          onClick: onClose,
        }, t('close')))
        footerButtons.push(h('button', {
          key: 'retry',
          type: 'button',
          className: 'gg-btn primary',
          onClick: onRetry,
        }, t('aiReanalyze')))
      }

      return h('div', {
        className: 'gg-modal-backdrop',
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) onClose()
        },
      }, h('div', {
        ref: modalRef,
        className: 'gg-modal gg-analysis-modal',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'gg-analysis-title',
        tabIndex: -1,
        onMouseDown: (event) => event.stopPropagation(),
      },
      h('div', { className: 'gg-analysis-head' },
        h('span', { className: 'gg-ai-mark', 'aria-hidden': true }, 'AI'),
        h('div', { className: 'gg-analysis-headtext' },
          h('div', { id: 'gg-analysis-title', className: 'gg-modal-title' }, t('aiTitle')),
          targetText === '' ? null : h('div', { className: 'gg-analysis-target', title: target.path }, targetText),
          meta === '' ? null : h('div', { className: 'gg-analysis-meta', title: meta }, meta)),
        h('button', {
          type: 'button',
          className: 'gg-diff-close',
          title: t('close'),
          'aria-label': t('close'),
          onClick: onClose,
        }, h(Icon, { name: 'close', size: 14 }))),
      h('div', { className: 'gg-analysis-body', 'aria-busy': loading ? 'true' : undefined }, body),
      h('div', { className: 'gg-analysis-footer' },
        h('div', { className: 'gg-analysis-note' }, t('aiSnapshotNote')),
        h('div', { className: 'gg-analysis-actions' }, footerButtons))))
    }

    function TagDialog({ initialName = '', initialMessage = '', busy, onCancel, onConfirm }) {
      const t = useLocale()
      const [name, setName] = useState(initialName)
      const [message, setMessage] = useState(initialMessage)
      const inputRef = useRef(null)

      useEffect(() => {
        inputRef.current?.focus()
        inputRef.current?.select?.()
      }, [])

      return h('div', {
        className: 'gg-modal-backdrop',
        onMouseDown: (event) => {
          if (event.target === event.currentTarget && !busy) onCancel()
        },
      }, h('form', {
        className: 'gg-modal',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': t('tag'),
        onSubmit: (event) => {
          event.preventDefault()
          if (!busy && name.trim() !== '') onConfirm(name.trim(), message.trim())
        },
        onMouseDown: (event) => event.stopPropagation(),
      },
      h('div', { className: 'gg-modal-title' }, t('tag')),
      h('div', { className: 'gg-field' },
        h('label', { htmlFor: 'gg-tag-name' }, t('tagName')),
        h('input', {
          id: 'gg-tag-name',
          ref: inputRef,
          value: name,
          placeholder: t('tagMessagePlaceholder'),
          onChange: (event) => setName(event.target.value),
          spellCheck: false,
          autoComplete: 'off',
        })),
      h('div', { className: 'gg-field' },
        h('label', { htmlFor: 'gg-tag-message' }, t('tagMessage')),
        h('textarea', {
          id: 'gg-tag-message',
          value: message,
          placeholder: t('tagMessage'),
          onChange: (event) => setMessage(event.target.value),
          spellCheck: false,
        })),
      h('div', { className: 'gg-modal-actions' },
        h('button', { type: 'button', className: 'gg-btn', onClick: onCancel, disabled: busy }, t('cancel')),
        h('button', {
          type: 'submit',
          className: 'gg-btn primary',
          disabled: busy || name.trim() === '',
        }, t('create')))))
    }

    function fileKind(status) {
      const value = String(status ?? '')
      if (value === '??' || value.includes('?')) return '?'
      if (value.includes('U')) return 'U'
      const first = value[0]
      if (first === 'A') return 'A'
      if (first === 'D') return 'D'
      if (first === 'R') return 'R'
      if (first === 'C') return 'C'
      if (first === 'T') return 'T'
      return 'M'
    }

    function fileKindLabel(status, t) {
      const kind = fileKind(status)
      if (kind === 'A') return t('added')
      if (kind === 'D') return t('deleted')
      if (kind === 'R') return t('renamed')
      if (kind === 'C') return t('fileCopied')
      if (kind === 'T') return t('typeChanged')
      return t('modified')
    }

    function workingKind(entry, t) {
      if (entry.conflicted) return t('conflicted')
      if (entry.untracked) return t('untracked')
      if (entry.staged && entry.unstaged) return t('staged') + ' + ' + t('unstaged')
      if (entry.staged) return t('staged')
      return t('unstaged')
    }

    function DiffLines({ text, t }) {
      if (!text || text.trim() === '') {
        return h('div', { className: 'gg-empty-detail' }, t('diffEmpty'))
      }
      const lines = text.split('\n')
      const limit = 3000
      let oldLine = 0
      let newLine = 0
      const nodes = []

      for (let index = 0; index < Math.min(lines.length, limit); index += 1) {
        const line = lines[index]
        let kind = 'ctx'
        let oldNumber = ''
        let newNumber = ''

        if (line.startsWith('@@')) {
          kind = 'hunk'
          const match = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(line)
          if (match !== null) {
            oldLine = Number(match[1])
            newLine = Number(match[2])
          }
        } else if (line.startsWith('+++') || line.startsWith('---') || line.startsWith('diff --git')
          || line.startsWith('index ') || line.startsWith('new file ') || line.startsWith('deleted file ')
          || line.startsWith('similarity index') || line.startsWith('rename ') || line.startsWith('copy ')
          || line.startsWith('old mode') || line.startsWith('new mode') || line.startsWith('\\ No newline')) {
          kind = 'meta'
        } else if (line.startsWith('+')) {
          kind = 'add'
          newNumber = newLine
          newLine += 1
        } else if (line.startsWith('-')) {
          kind = 'del'
          oldNumber = oldLine
          oldLine += 1
        } else if (line.startsWith(' ')) {
          oldNumber = oldLine
          newNumber = newLine
          oldLine += 1
          newLine += 1
        }

        nodes.push(h('div', { key: index, className: `gg-diff-line ${kind}` },
          h('span', { className: 'gg-diff-num' }, oldNumber),
          h('span', { className: 'gg-diff-num' }, newNumber),
          h('span', { className: 'gg-diff-code' }, line === '' ? ' ' : line)))
      }

      if (lines.length > limit) {
        nodes.push(h('div', { key: 'truncated', className: 'gg-diff-line meta' },
          h('span', { className: 'gg-diff-code' }, t('diffTruncated'))))
      }

      return h('div', { className: 'gg-diff' }, nodes)
    }

    /**
     * Turn a unified diff into side-by-side rows. Consecutive removed and
     * added lines in a hunk are paired so old and new text line up on the
     * left and right halves.
     */
    function parseSplitDiff(text) {
      const rows = []
      if (typeof text !== 'string' || text === '') return rows
      const lines = text.split('\n')
      const limit = 4000
      let oldLine = 0
      let newLine = 0
      let inHunk = false
      let pendingDel = []
      let pendingAdd = []
      const flush = () => {
        if (pendingDel.length === 0 && pendingAdd.length === 0) return
        const count = Math.max(pendingDel.length, pendingAdd.length)
        for (let index = 0; index < count; index += 1) {
          rows.push({ kind: 'change', old: pendingDel[index] ?? null, new: pendingAdd[index] ?? null })
        }
        pendingDel = []
        pendingAdd = []
      }
      const startHunk = (line) => {
        const match = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(line)
        if (match !== null) {
          oldLine = Number(match[1])
          newLine = Number(match[2])
        }
        flush()
        inHunk = true
        rows.push({ kind: 'hunk', text: line })
      }

      const end = Math.min(lines.length, limit)
      for (let index = 0; index < end; index += 1) {
        let line = lines[index]
        if (line.endsWith('\r')) line = line.slice(0, -1)
        if (line.startsWith('diff --git ')) {
          flush()
          inHunk = false
          rows.push({ kind: 'meta', text: line })
          continue
        }
        if (!inHunk) {
          if (line.startsWith('@@')) startHunk(line)
          else if (line !== '') rows.push({ kind: 'meta', text: line })
          continue
        }
        if (line.startsWith('@@')) {
          startHunk(line)
          continue
        }
        if (line.startsWith('+')) {
          pendingAdd.push({ number: newLine, text: line.slice(1), kind: 'add' })
          newLine += 1
          continue
        }
        if (line.startsWith('-')) {
          pendingDel.push({ number: oldLine, text: line.slice(1), kind: 'del' })
          oldLine += 1
          continue
        }
        if (line.startsWith(' ')) {
          flush()
          rows.push({
            kind: 'context',
            old: { number: oldLine, text: line.slice(1), kind: 'ctx' },
            new: { number: newLine, text: line.slice(1), kind: 'ctx' },
          })
          oldLine += 1
          newLine += 1
          continue
        }
        if (line.startsWith('\\')) {
          flush()
          rows.push({ kind: 'meta', text: line })
          continue
        }
        if (line !== '') {
          flush()
          rows.push({ kind: 'meta', text: line })
        }
      }
      flush()
      if (lines.length > end) rows.push({ kind: 'truncated' })
      return rows
    }

    function SplitDiffLines({ text, t }) {
      if (!text || text.trim() === '') {
        return h('div', { className: 'gg-empty-detail' }, t('diffEmpty'))
      }
      const rows = parseSplitDiff(text)
      if (rows.length === 0) {
        return h('div', { className: 'gg-empty-detail' }, t('diffEmpty'))
      }
      const renderSide = (cell, kind) => h('div', {
        className: classNames(
          'gg-split-side',
          kind === 'new' && 'gg-split-new-side',
          cell === null ? 'gg-split-empty' : null,
          cell?.kind === 'del' ? 'gg-split-del' : null,
          cell?.kind === 'add' ? 'gg-split-add' : null,
        ),
      },
      h('span', { className: 'gg-split-num' }, cell === null ? '' : cell.number),
      h('span', { className: 'gg-split-code' }, cell === null ? '' : cell.text))

      return h('div', { className: 'gg-diff gg-split-diff' },
        rows.map((row, index) => {
          if (row.kind === 'meta') {
            return h('div', { key: index, className: 'gg-split-row gg-split-meta' },
              h('span', { className: 'gg-split-code' }, row.text))
          }
          if (row.kind === 'hunk') {
            return h('div', { key: index, className: 'gg-split-row gg-split-hunk' },
              h('span', { className: 'gg-split-code' }, row.text))
          }
          if (row.kind === 'truncated') {
            return h('div', { key: index, className: 'gg-split-row gg-split-meta' },
              h('span', { className: 'gg-split-code' }, t('diffTruncated')))
          }
          return h('div', { key: index, className: 'gg-split-row' },
            renderSide(row.old, 'old'),
            renderSide(row.new, 'new'))
        }))
    }

    function FileList({ files, active, onSelect, t, working = false, stats }) {
      if (files.length === 0) {
        return h('div', { className: 'gg-empty-detail', style: { padding: '14px' } }, t('noFiles'))
      }
      const interactive = typeof onSelect === 'function'
      return h('div', { className: 'gg-file-list' }, files.map((file, index) => {
        const path = file.path
        const status = working ? file.xy : file.status
        const stat = stats?.[path]
        const rowProps = {
          key: `${path}:${index}`,
          className: 'gg-file-row',
          'data-active': active === path ? 'true' : undefined,
          title: path,
        }
        if (interactive) {
          rowProps.type = 'button'
          rowProps.onClick = () => onSelect(path)
        } else {
          rowProps.style = { cursor: 'default' }
        }
        return h(interactive ? 'button' : 'div', rowProps,
        h('span', { className: 'gg-file-status', 'data-kind': fileKind(status) }, fileKind(status) === 'M' ? 'M' : fileKind(status)),
        h('span', { className: 'gg-file-main' },
          h('span', { className: 'gg-file-path' }, path),
          stat !== undefined && stat !== null
            ? h('span', { className: 'gg-file-stats' },
              '(', h('span', { className: 'gg-file-add' }, `+${stat.additions ?? 0}`),
              ' | ', h('span', { className: 'gg-file-del' }, `-${stat.deletions ?? 0}`), ')')
            : null),
        file.originalPath ? h('span', { className: 'gg-file-original' }, `← ${file.originalPath}`) : null,
        working ? h('span', { className: 'gg-file-original' }, workingKind(file, t)) : null)
      }))
    }

    function DetailMeta({ label, children, mono = false }) {
      return h(Fragment, null,
        h('div', { className: 'gg-meta-label' }, label),
        h('div', { className: classNames('gg-meta-value', mono && 'mono') }, children))
    }

    function worktreeCreatorLabel(creator, t) {
      if (creator === null || creator === undefined) return ''
      const name = typeof creator.title === 'string' && creator.title.trim() !== ''
        ? creator.title.trim()
        : String(creator.sessionId ?? '').replace(/^session-/, '').slice(0, 8)
      if (name === '') return ''
      return `${t(creator.isBranch === false ? 'worktreeCreatorSession' : 'worktreeCreatorBranch')}: ${name}`
    }

    function sessionShortId(sessionId) {
      return String(sessionId ?? '').replace(/^session-/, '').slice(0, 8)
    }

    function worktreeSessionLabel(session) {
      const title = typeof session?.title === 'string' ? session.title.trim() : ''
      return title !== '' ? title : sessionShortId(session?.sessionId)
    }

    /**
     * Unarchived conversations bound to one worktree. The host filters archived
     * sessions too; keeping the client-side check makes an archive action in
     * the session list take effect immediately while the graph stays open.
     */
    function worktreeBoundSessions(item, archivedSessions) {
      const source = Array.isArray(item?.sessions)
        ? item.sessions
        : (typeof item?.createdBy?.sessionId === 'string' && item.createdBy.sessionId !== ''
          ? [{ sessionId: item.createdBy.sessionId, title: item.createdBy.title ?? '' }]
          : [])
      const seen = new Set()
      const result = []
      for (const entry of source) {
        const sessionId = typeof entry?.sessionId === 'string' ? entry.sessionId : ''
        if (sessionId === '' || seen.has(sessionId) || archivedSessions.has(sessionId)) continue
        seen.add(sessionId)
        result.push({
          sessionId,
          title: typeof entry?.title === 'string' ? entry.title.trim() : '',
          createdAt: typeof entry?.createdAt === 'number' ? entry.createdAt : 0,
          cwd: typeof entry?.cwd === 'string' ? entry.cwd : '',
          live: entry?.live === true,
          boundBy: entry?.boundBy !== null && typeof entry?.boundBy === 'object'
            ? entry.boundBy
            : null,
        })
      }
      return result
    }

    const SKELETON_PATH_WIDTHS = [78, 56, 84, 62, 70, 48, 82]
    const SKELETON_META_LABEL_WIDTHS = [36, 52, 40, 56, 32]
    const SKELETON_META_VALUE_WIDTHS = [78, 42, 68, 72, 48]

    function SkeletonFileRows({ count }) {
      const total = Number.isFinite(count) ? Math.min(Math.max(0, count), 12) : 0
      if (total === 0) return null
      return h('div', { className: 'gg-file-list gg-skeleton-file-list', 'aria-hidden': true },
        Array.from({ length: total }, (_, index) => h('div', { key: index, className: 'gg-skeleton-file-row' },
          h('span', { className: 'gg-skeleton-box' }),
          h('span', { className: 'gg-skeleton-file-main' },
            h('span', {
              className: 'gg-skeleton-bar',
              style: { width: `${SKELETON_PATH_WIDTHS[index % SKELETON_PATH_WIDTHS.length]}%` },
            })),
          h('span', { className: 'gg-skeleton-bar gg-skeleton-stat' }))))
    }

    function SkeletonFileSection({ rows }) {
      return h(Fragment, null,
        h('div', { className: 'gg-skeleton-section-head', 'aria-hidden': true },
          h('span', { className: 'gg-skeleton-bar' }),
          h('span', { className: 'gg-skeleton-box' })),
        h(SkeletonFileRows, { count: rows }))
    }

    function CommitDetailSkeleton({ rows = 4, label }) {
      return h('div', { className: 'gg-inline-grid gg-skeleton', role: 'status', 'aria-busy': 'true' },
        h('span', { className: 'gg-sr-only' }, label),
        h('div', { className: 'gg-inline-meta', 'aria-hidden': true },
          h('div', { className: 'gg-skeleton-meta' },
            SKELETON_META_LABEL_WIDTHS.map((width, index) => h(Fragment, { key: index },
              h('span', { className: 'gg-skeleton-bar', style: { width: `${width}px` } }),
              h('span', {
                className: 'gg-skeleton-bar',
                style: { width: `${SKELETON_META_VALUE_WIDTHS[index]}%` },
              })))),
          h('div', { className: 'gg-skeleton-message' },
            h('span', { className: 'gg-skeleton-bar', style: { width: '88%' } }),
            h('span', { className: 'gg-skeleton-bar', style: { width: '54%' } }))),
        h('div', { className: 'gg-inline-files', 'aria-hidden': true },
          h(SkeletonFileSection, { rows })))
    }

    function WorktreeDetailSkeleton({ count, label }) {
      return h('div', { className: 'gg-inline-block gg-skeleton', role: 'status', 'aria-busy': 'true' },
        h('span', { className: 'gg-sr-only' }, label),
        count > 0
          ? h('div', { 'aria-hidden': true }, h(SkeletonFileSection, { rows: count }))
          : h('div', { className: 'gg-skeleton-empty', 'aria-hidden': true },
            h('span', { className: 'gg-skeleton-bar', style: { width: '118px' } })))
    }

    function DetailPane({
      status, worktree, refColor, detail, detailError = null, working, workingError, diff, diffLoading, activeFile,
      compare, compareData, compareLoading, compareError, fileStats, workingLinkLanes = [],
      onSelectFile, onSelectCommit, onCloseDiff, onCloseCompare, laneRow, lanesBefore, onContextMenu, onRefContextMenu,
      onAnalyzeWorktree, analyzeLoading = false, analyzeActive = false,
    }) {
      const t = useLocale()

      const panel = (content) => h('div', {
        className: 'gg-inline-detail',
        onContextMenu,
      },
      h('div', { className: 'gg-inline-lanes', 'aria-hidden': true },
        Array.isArray(lanesBefore ?? laneRow?.after)
          ? (lanesBefore ?? laneRow.after).map((oid, index) => oid === null || oid === undefined
            ? null
            : h('span', {
              key: `lane-${index}`,
              className: 'gg-inline-lane-line',
              style: { left: `${20 + index * 16}px`, background: laneColor(index) },
            }))
          : null,
        workingLinkLanes.map((lane) => h('span', {
          key: `working-link-${lane}`,
          className: 'gg-inline-lane-line gg-inline-lane-dashed',
          style: { left: `${20 + lane * 16}px`, '--gg-working-edge': laneColor(lane) },
        }))),
      h('div', { className: 'gg-inline-content' }, content))

      const fileSection = (files, options = {}) => h(Fragment, null,
        h('div', { className: classNames('gg-section-head', options.action ? 'gg-section-head-action' : undefined) },
          h('div', { className: 'gg-section-title' }, t('changedFiles')),
          h('span', { className: 'gg-count-badge' }, String(files.length)),
          options.action ?? null,
          options.stat ? h('span', { className: 'gg-file-original' }, options.stat) : null),
        h(FileList, {
          files,
          active: options.active ?? null,
          onSelect: options.onSelect,
          t,
          working: options.working === true,
          stats: fileStats,
        }))

      const diffSection = (fileLabel, text, loading, truncated, onClose) => h('div', { className: 'gg-diff-main' },
        h('div', { className: 'gg-diff-head' },
          h(Icon, { name: 'git', size: 13 }),
          h('span', { className: 'gg-file-path' }, fileLabel),
          truncated ? h('span', { className: 'gg-file-original' }, t('diffTruncated')) : null,
          h('button', {
            type: 'button',
            className: 'gg-diff-close',
            title: t('close'),
            'aria-label': t('close'),
            onClick: onClose,
          }, h(Icon, { name: 'close', size: 14 }))),
        loading
          ? h('div', { className: 'gg-center gg-inline-center' }, h('div', { className: 'gg-spinner' }), t('loadingDiff'))
          : h(SplitDiffLines, { text: text ?? '', t }))

      if (compare.length === 2) {
        return panel(h(Fragment, null,
          h('div', { className: 'gg-inline-head' },
            h('div', { className: 'gg-detail-title' }, t('compareTitle', {
              from: compare[0].slice(0, 8),
              to: compare[1].slice(0, 8),
            }))),
          compareLoading ? h('div', { className: 'gg-center gg-inline-center' }, h('div', { className: 'gg-spinner' }), t('loadingDiff')) : null,
          compareError != null && !compareLoading ? h('div', { className: 'gg-empty-detail' }, compareError) : null,
          compareData === null && compareError == null && !compareLoading ? h('div', { className: 'gg-empty-detail' }, t('compareEmpty')) : null,
          compareData === null ? null : h('div', { className: 'gg-diff-layout' },
            h('div', { className: 'gg-diff-files-col' }, fileSection(compareData.files)),
            diffSection(`${compare[0].slice(0, 8)} → ${compare[1].slice(0, 8)}`, compareData.text, false, compareData.truncated, onCloseCompare))))
      }

      if (worktree !== undefined) {
        const files = working?.files ?? []
        const analysisButton = typeof onAnalyzeWorktree === 'function' && (worktree.counts?.total ?? 0) > 0
          ? h('button', {
            type: 'button',
            className: 'gg-ai-button',
            disabled: analyzeLoading,
            title: analyzeLoading ? t('aiAnalyzing') : `${t('aiAnalyze')} · ${t('aiAnalyzeHint')}`,
            'aria-label': t('aiAnalyzeWorktree', { name: worktree.branch || worktree.name || t('worktree') }),
            'data-active': analyzeActive ? 'true' : undefined,
            onClick: () => onAnalyzeWorktree(),
          }, analyzeLoading
            ? h('span', { className: 'gg-ai-spinner', 'aria-hidden': true })
            : h(AiSummaryIcon, { size: 18 }))
          : null
        const creatorLabel = worktreeCreatorLabel(worktree.createdBy, t)
        const header = h('div', { className: 'gg-inline-head' },
          h('div', { className: 'gg-detail-title' }, worktree.branch || worktree.name || t('working')),
          h('div', { className: 'gg-detail-sub' },
            h('span', { title: worktree.path }, worktree.path),
            h('span', null, t('workingCount', { count: worktree.counts.total })),
            creatorLabel === ''
              ? null
              : h('span', {
                className: 'gg-worktree-item-creator',
                title: `${creatorLabel} · ${worktree.createdBy.sessionId}`,
              }, creatorLabel),
            worktree.current && status !== null && status.operation.length > 0
              ? h('span', { className: 'gg-ref-chip', 'data-type': 'tag', style: { '--gg-ref-color': '#b45309' } }, operationLabel(status.operation[0], t))
              : null))
        if (activeFile !== null) {
          return panel(h(Fragment, null,
            header,
            h('div', { className: 'gg-diff-layout' },
              h('div', { className: 'gg-diff-files-col' }, fileSection(files, {
                active: activeFile,
                onSelect: onSelectFile,
                working: true,
                action: analysisButton,
              })),
              diffSection(activeFile, diff?.text, diffLoading, diff?.truncated, onCloseDiff))))
        }
        const workingPending = working === null && workingError === null
        return panel(h(Fragment, null,
          header,
          workingPending
            ? h(WorktreeDetailSkeleton, {
              count: worktree.counts?.total ?? 0,
              label: t('loadingChanges'),
            })
            : null,
          !workingPending && workingError !== null ? h('div', { className: 'gg-empty-detail', role: 'status' }, workingError) : null,
          !workingPending && workingError === null && working !== null && files.length === 0 ? h('div', { className: 'gg-empty-detail' }, t('workingClean')) : null,
          files.length > 0 ? h('div', { className: 'gg-inline-block' }, fileSection(files, {
            onSelect: onSelectFile,
            working: true,
            action: analysisButton,
          })) : null))
      }

      if (detail === null) {
        return panel(detailError === null
          ? h(CommitDetailSkeleton, { label: t('loadingCommit') })
          : h('div', { className: 'gg-empty-detail', role: 'status' }, detailError))
      }

      const files = detail.files ?? []
      const message = (detail.body ?? '').trim() || detail.subject || ''
      if (activeFile !== null) {
        return panel(h('div', { className: 'gg-diff-layout' },
          h('div', { className: 'gg-diff-files-col' }, fileSection(files, {
            active: activeFile,
            onSelect: onSelectFile,
            stat: detail.stat,
          })),
          diffSection(activeFile, diff?.text, diffLoading, diff?.truncated, onCloseDiff)))
      }
      const parents = detail.parents.length === 0
        ? '—'
        : detail.parents.map((parent) => h('span', {
          key: parent,
          className: 'gg-parent-link',
          role: 'link',
          tabIndex: 0,
          title: parent,
          onClick: () => onSelectCommit(parent),
          onKeyDown: (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              onSelectCommit(parent)
            }
          },
        }, parent.slice(0, 8)))

      return panel(h('div', { className: 'gg-inline-grid' },
        h('div', { className: 'gg-inline-meta' },
          h('div', { className: 'gg-meta-grid gg-inline-meta-grid' },
            h(DetailMeta, { label: t('commit') }, h('span', { className: 'gg-mono gg-inline-oid' }, detail.oid)),
            h(DetailMeta, { label: t('parents') }, parents),
            h(DetailMeta, { label: t('author') }, `${detail.authorName}${detail.authorEmail ? ` <${detail.authorEmail}>` : ''}`),
            h(DetailMeta, { label: t('committer') }, `${detail.committerName}${detail.committerEmail ? ` <${detail.committerEmail}>` : ''}`),
            h(DetailMeta, { label: t('date') }, formatDate(detail.committerTime, false)),
            detail.refs.length > 0 ? h(DetailMeta, {
              label: t('refs'),
            }, h(RefChips, {
              refs: detail.refs,
              max: 6,
              color: refColor,
              onRefContextMenu,
            })) : null),
          message !== '' ? h('pre', { className: 'gg-body-text' }, message) : null),
        h('div', { className: 'gg-inline-files' },
          fileSection(files, { active: activeFile, onSelect: onSelectFile, stat: detail.stat }))))
    }

    function operationLabel(marker, t) {
      if (marker === 'MERGE_HEAD') return t('mergeOp')
      if (marker === 'CHERRY_PICK_HEAD') return t('cherryPickOp')
      if (marker === 'REVERT_HEAD') return t('revertOp')
      if (marker === 'BISECT_LOG') return t('bisectOp')
      if (marker === 'rebase-merge' || marker === 'rebase-apply') return t('rebaseOp')
      if (marker === 'sequencer') return t('sequencerOp')
      return marker
    }

    function describeError(error, t) {
      if (error === null || error === undefined) return t('errorUnknown')
      const code = String(error.code ?? '')
      const message = String(error.message ?? '')
      if (code === 'workspace-unknown') return t('errorWorkspace')
      if (code === 'git-missing') return t('errorGitMissing')
      if (code === 'not-a-repo') return t('errorNotRepo')
      if (code === 'invalid-ref') return t('errorInvalidRef')
      if (code === 'unknown-request') return t('hostRestart')
      if (code === 'bad-action') {
        return /^unknown git graph request\.$/i.test(message) ? t('hostRestart') : t('errorBadAction')
      }
      if (code === 'bad-path') return t('errorBadPath')
      if (code === 'not-found') return t('errorNotFound')
      if (code === 'detached') return t('errorDetached')
      if (code === 'git-failed') return t('errorGitFailed', { message })
      if (code === 'session-unavailable') return t('errorSessionUnavailable')
      if (code === 'session-create') return t('errorSessionCreate')
      if (code === 'session-cwd') return t('errorSessionCwd')
      if (code === 'worktree-main') return t('errorWorktreeMain')
      if (code === 'worktree-current') return t('errorWorktreeCurrent')
      if (code === 'worktree-locked') return t('errorWorktreeLocked')
      if (code === 'worktree-detached') return t('errorWorktreeDetached')
      if (code === 'worktree-unmerged') return t('errorWorktreeUnmerged')
      if (code === 'worktree-dirty') return t('errorWorktreeDirty')
      if (code === 'ai-no-changes') return t('aiNoChanges')
      if (code === 'ai-unavailable') return t('aiUnavailable')
      if (code === 'ai-timeout') return t('aiTimeout')
      if (code === 'ai-failed') return t('aiFailed', { message })
      if (code === 'ai-aborted') return t('errorUnknown')
      return message || t('errorUnknown')
    }

    /** Left-hand Source Control column: repository/worktree tree + commit box + staged / unstaged groups. */
    function ScmColumn({ counts = { total: 0, staged: 0 }, working, workingLoading, workingError,
      message, onMessage, onCommit,
      onStage, onUnstage, onStageAll, onUnstageAll, onDiscard, onSelectFile,
      selectedFile, busy, t,
      worktrees, worktreesError, activeWorktreePath, onSelectWorktree, onOpenConversation,
      onOpenWorktreeConversations, onWorktreeContextMenu }) {
      const archivedSessionIds = useArchivedSessionIds()
      const archivedSessions = useMemo(() => new Set(archivedSessionIds), [archivedSessionIds])
      const [collapsedGroups, setCollapsedGroups] = useState({ staged: false, unstaged: false })
      const [reposOpen, setReposOpen] = useState(true)
      const messageRef = useRef(null)
      useEffect(() => {
        const field = messageRef.current
        if (field === null) return
        field.style.height = 'auto'
        const border = field.offsetHeight - field.clientHeight
        const neededHeight = field.scrollHeight + border
        const maxHeight = 160
        const nextHeight = Math.min(Math.max(neededHeight, 34), maxHeight)
        field.style.height = `${nextHeight}px`
        field.style.overflowY = neededHeight > maxHeight ? 'auto' : 'hidden'
      }, [message])
      const files = working?.files ?? []
      const staged = files.filter((file) => file.staged)
      const unstaged = files.filter((file) => !file.staged)

      const renderGroup = (title, entries, kind) => {
        const isCollapsed = collapsedGroups[kind] === true
        const toggle = () => setCollapsedGroups((current) => ({ ...current, [kind]: !current[kind] }))
        return h('section', { className: 'gg-scm-group', 'data-collapsed': isCollapsed ? 'true' : undefined },
        h('div', { className: 'gg-scm-group-head' },
          h('button', {
            type: 'button',
            className: 'gg-scm-group-toggle',
            'aria-expanded': !isCollapsed,
            title: isCollapsed ? t('expand') : t('collapse'),
            onClick: toggle,
          },
          h(Icon, { name: 'chevron', size: 13, className: 'gg-scm-chevron' }),
          h('span', { className: 'gg-scm-group-title' }, title),
          h('span', { className: 'gg-count-badge' }, String(entries.length))),
          h('span', { className: 'gg-grow' }),
          kind === 'staged'
            ? h('button', {
              type: 'button', className: 'gg-scm-mini', title: t('unstageAll'),
              disabled: busy || entries.length === 0, onClick: onUnstageAll,
            }, h(Icon, { name: 'minus', size: 13 }))
            : h('button', {
              type: 'button', className: 'gg-scm-mini', title: t('stageAll'),
              disabled: busy || entries.length === 0, onClick: onStageAll,
            }, h(Icon, { name: 'plus', size: 13 }))),
        isCollapsed ? null : h('div', { className: 'gg-scm-group-body' },
          entries.length === 0
          ? h('div', { className: 'gg-scm-empty' }, kind === 'staged' ? t('noStaged') : t('noUnstaged'))
          : h('div', { className: 'gg-scm-files' }, entries.map((file) => {
            const code = file.xy ?? (file.untracked ? '??' : 'M ')
            const badge = file.conflicted || code.includes('U') || code === 'AA' ? '!'
              : file.untracked || code === '??' ? 'U'
                : code.trim().charAt(0)
            return h('div', {
              key: file.path,
              className: 'gg-scm-file',
              'data-active': selectedFile === file.path ? 'true' : undefined,
            },
            h('button', {
              type: 'button', className: 'gg-scm-file-name', title: file.path,
              onClick: () => onSelectFile(file.path),
            },
            h('span', { className: 'gg-scm-status' }, badge),
            h('span', { className: 'gg-truncate' }, file.display || file.path)),
            h('span', { className: 'gg-scm-file-actions' },
              kind === 'staged'
                ? h('button', {
                  type: 'button', className: 'gg-scm-mini', title: t('unstage'),
                  disabled: busy, onClick: () => onUnstage([file.path]),
                }, h(Icon, { name: 'minus', size: 12 }))
                : h(Fragment, null,
                  h('button', {
                    type: 'button', className: 'gg-scm-mini', title: t('stage'),
                    disabled: busy, onClick: () => onStage([file.path]),
                  }, h(Icon, { name: 'plus', size: 12 })),
                  h('button', {
                    type: 'button', className: 'gg-scm-mini danger', title: t('discard'),
                    disabled: busy, onClick: () => onDiscard([file.path], file.path),
                  }, h(Icon, { name: 'revert', size: 12 })))))
          }))))
      }

      const worktreeList = worktrees ?? []
      const mainWorktree = worktreeList.find((item) => item.main) ?? worktreeList[0] ?? null
      const linkedWorktrees = worktreeList.filter((item) => item !== mainWorktree)
      const renderWorktreeRow = (item, child) => {
        const label = item.branch || (item.oid ? t('detached') : item.name)
        const blocked = item.prunable || item.counts === null
        const reason = item.prunable ? t('worktreeUnavailable')
          : item.unregistered ? t('worktreeUnregistered') : t('worktreeUnavailable')
        const creatorLabel = worktreeCreatorLabel(item.createdBy, t)
        const creatorSuffix = creatorLabel === '' ? '' : ` · ${creatorLabel}`
        const boundSessions = worktreeBoundSessions(item, archivedSessions)
        const sessionCount = boundSessions.length
        const conversationHint = sessionCount === 0
          ? ''
          : sessionCount === 1
            ? `${t('openWorktreeConversation')} · ${worktreeSessionLabel(boundSessions[0])}`
            : `${t('openWorktreeConversationCount', { count: sessionCount })}${creatorLabel === '' ? '' : ` · ${creatorLabel}`}`
        return h('div', {
          key: item.path,
          className: 'gg-scm-worktree-row',
          'data-active': item.path === activeWorktreePath ? 'true' : undefined,
          'data-current': item.current === true ? 'true' : undefined,
          onContextMenu: (event) => onWorktreeContextMenu?.(event, item),
        },
        h('button', {
          type: 'button',
          className: child ? 'gg-scm-worktree-child' : 'gg-scm-repo-root',
          title: blocked ? `${label}${creatorSuffix} · ${reason}` : `${label}${creatorSuffix} · ${item.path}`,
          disabled: blocked,
          onClick: () => onSelectWorktree?.(item),
        },
        child ? h(WorktreeIcon, { size: 14 }) : h(Icon, { name: 'git', size: 14 }),
        h('span', { className: 'gg-scm-worktree-name' }, child ? label : item.name),
        item.current === true ? h('span', { className: 'gg-scm-worktree-here' }, t('worktreeHere')) : null,
        child ? null : h('span', { className: 'gg-scm-worktree-branch', title: label }, label)),
        sessionCount === 0 && !(item.counts !== null && item.counts.total > 0)
          ? null
          : h('span', {
            className: 'gg-scm-worktree-tail',
            'data-has-sessions': sessionCount > 0 ? 'true' : undefined,
          },
            item.counts !== null && item.counts.total > 0
              ? h('span', {
                className: 'gg-count-badge gg-scm-worktree-count',
                title: t('workingCount', { count: item.counts.total }),
              }, String(item.counts.total))
              : null,
            sessionCount === 0
              ? null
              : h('button', {
                type: 'button',
                className: 'gg-scm-worktree-conversation',
                title: conversationHint,
                'aria-label': conversationHint,
                'aria-haspopup': 'dialog',
                onClick: (event) => {
                  event.stopPropagation()
                  onOpenWorktreeConversations?.(event, item, boundSessions)
                },
              }, h(Icon, { name: 'conversation', size: 13 }))))
      }
      const reposSection = h('section', {
        className: 'gg-scm-card gg-scm-repos',
        'aria-label': t('repositories'),
        'data-collapsed': reposOpen ? undefined : 'true',
      },
        h('div', { className: 'gg-scm-repos-head' },
          h('button', {
            type: 'button',
            className: 'gg-scm-repos-toggle',
            'aria-expanded': reposOpen,
            title: reposOpen ? t('collapse') : t('expand'),
            onClick: () => setReposOpen((value) => !value),
          },
          h(Icon, { name: 'chevron', size: 13, className: 'gg-scm-chevron' }),
          h('span', { className: 'gg-scm-repos-title' }, t('repositories')),
          worktrees === null ? null : h('span', { className: 'gg-count-badge' }, String(worktreeList.length)))),
        h('div', {
          className: 'gg-scm-repos-body',
          'data-collapsed': reposOpen ? undefined : 'true',
        }, h('div', { className: 'gg-scm-repos-body-inner' },
          worktreesError !== null
            ? h('div', { className: 'gg-scm-worktrees-error', role: 'status' },
              worktreesError.code === 'bad-action'
                ? t('worktreesHostRestart')
                : t('worktreesLoadError', { reason: describeError(worktreesError, t) }))
            : worktrees === null
              ? h('div', { className: 'gg-scm-worktrees-empty' }, t('loading'))
              : h('div', { className: 'gg-scm-worktree-list' },
                mainWorktree === null ? null : renderWorktreeRow(mainWorktree, false),
                linkedWorktrees.map((item) => renderWorktreeRow(item, true))))))

      return h('aside', { className: 'gg-scm' },
        reposSection,
        h('div', { className: 'gg-scm-card gg-scm-work' },
        h('div', { className: 'gg-scm-commit' },
          h('textarea', {
            ref: messageRef,
            className: 'gg-scm-input', rows: 1, value: message,
            placeholder: t('commitMessagePlaceholder'),
            'aria-label': t('commitMessage'),
            onChange: (event) => onMessage(event.target.value),
            onKeyDown: (event) => {
              if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
                event.preventDefault()
                onCommit()
              }
            },
          }),
          h('button', {
            type: 'button', className: 'gg-btn primary gg-scm-commit-button',
            disabled: busy || counts.staged === 0, onClick: onCommit,
            title: counts.staged === 0 ? t('noStaged') : t('commitMessage'),
          }, h(Icon, { name: 'check', size: 14 }), h('span', null, t('commit')))),
        workingError !== null && workingError !== undefined && workingError !== ''
          ? h('div', { className: 'gg-scm-error', role: 'status' }, workingError)
          : workingLoading && files.length === 0
            ? h('div', { className: 'gg-center' }, h('div', { className: 'gg-spinner' }), t('loading'))
            : h('div', { className: 'gg-scm-groups' },
              renderGroup(t('stagedChanges'), staged, 'staged'),
              renderGroup(t('unstagedChanges'), unstaged, 'unstaged'))))
    }

    function GraphApp({ cwd, sessionId, onClose, onChanged, onOpenConversation }) {
      const t = useLocale()
      const worktreeKey = useCallback((item) => item.current ? 'WORKTREE' : `worktree:${item.path}`, [])
      const worktreeLabel = useCallback(
        (item) => item.branch || (item.oid ? t('detached') : item.name),
        [t],
      )
      const [settings, setSettings] = useState(() => ({
        showRemotes: true,
        showTags: true,
        compact: false,
        relativeDates: true,
        autoRefresh: true,
        showGraph: true,
        scmCollapsed: false,
        ...readSettings(),
      }))
      const [viewportWidth, setViewportWidth] = useState(() => (typeof window === 'undefined' ? 1440 : window.innerWidth))
      const [scmWidth, setScmWidth] = useState(() => clampScmWidth(
        settings.scmWidth,
        typeof window === 'undefined' ? 1440 : window.innerWidth,
      ))
      const [scmResizing, setScmResizing] = useState(false)
      const [status, setStatus] = useState(null)
      const [graphData, setGraphData] = useState(null)
      const [loading, setLoading] = useState(true)
      const [graphLoading, setGraphLoading] = useState(false)
      const [error, setError] = useState(null)
      const [selected, setSelected] = useState(null)
      const [detail, setDetail] = useState(null)
      const [detailError, setDetailError] = useState(null)
      const [working, setWorking] = useState(null)
      const [worktrees, setWorktrees] = useState(null)
      const [worktreesError, setWorktreesError] = useState(null)
      const [linkedWorking, setLinkedWorking] = useState(null)
      const [scmWorktreePath, setScmWorktreePath] = useState(null)
      const [scmLinkedWorking, setScmLinkedWorking] = useState(null)
      const [scmLinkedLoading, setScmLinkedLoading] = useState(false)
      const [scmLinkedError, setScmLinkedError] = useState(null)
      const [workingError, setWorkingError] = useState(null)
      const [fileStats, setFileStats] = useState({})
      const [workingLoading, setWorkingLoading] = useState(false)
      const [activeFile, setActiveFile] = useState(null)
      const [diff, setDiff] = useState(null)
      const [diffLoading, setDiffLoading] = useState(false)
      const [compare, setCompare] = useState([])
      const [compareData, setCompareData] = useState(null)
      const [compareLoading, setCompareLoading] = useState(false)
      const [compareError, setCompareError] = useState(null)
      const [search, setSearch] = useState('')
      const [searchOpen, setSearchOpen] = useState(false)
      const [refFilters, setRefFilters] = useState([])
      const [limit, setLimit] = useState(400)
      const [menu, setMenu] = useState(null)
      const [dialog, setDialog] = useState(null)
      const [toasts, setToasts] = useState([])
      const [busy, setBusy] = useState(false)
      const [activeAction, setActiveAction] = useState(null)
      const [settingsOpen, setSettingsOpen] = useState(false)
      const [dataVersion, setDataVersion] = useState(0)
      const [commitMessage, setCommitMessage] = useState('')
      const [scmActiveFile, setScmActiveFile] = useState(null)
      const [analysisOpen, setAnalysisOpen] = useState(false)
      const [analysisTarget, setAnalysisTarget] = useState(null)
      const [analysisResult, setAnalysisResult] = useState(null)
      const [analysisLoading, setAnalysisLoading] = useState(false)
      const [analysisError, setAnalysisError] = useState(null)
      const [worktreeSessionPicker, setWorktreeSessionPicker] = useState(null)
      const loadSeq = useRef(0)
      const worktreeSeq = useRef(0)
      const fileSeq = useRef(0)
      const analysisSeq = useRef(0)
      const analysisAbort = useRef(null)
      const openFile = useRef(null)
      const lastDiffRefresh = useRef(0)
      const busyRef = useRef(false)
      const dataLoadedRef = useRef(false)
      const quietErrorAtRef = useRef(0)
      const lastFocus = useRef(0)
      const searchRef = useRef(null)
      const listRef = useRef(null)
      const pendingScmFile = useRef(null)
      const dialogRef = useRef(null)
      const backdropRef = useRef(null)
      const scmDragRef = useRef(null)
      const linkedPath = selected?.startsWith('worktree:') ? selected.slice('worktree:'.length) : undefined
      const workingSelected = selected === 'WORKTREE' || linkedPath !== undefined
      const scmSelectedWorktree = worktrees === null
        ? null
        : (worktrees.find((item) => item.path === scmWorktreePath)
          ?? worktrees.find((item) => item.current)
          ?? worktrees[0]
          ?? null)
      const scmSelectedIsCurrent = scmSelectedWorktree === null || scmSelectedWorktree.current === true
      const scmSelectedPath = scmSelectedWorktree?.path ?? null
      const scmWorkingData = scmSelectedIsCurrent
        ? working
        : (scmLinkedWorking?.path === scmSelectedPath ? scmLinkedWorking.value : null)
      const scmWorkingBusy = scmSelectedIsCurrent ? workingLoading : scmLinkedLoading
      const scmWorkingErrorText = scmSelectedIsCurrent ? workingError : scmLinkedError
      const scmCounts = scmWorkingData?.counts
        ?? scmSelectedWorktree?.counts
        ?? working?.counts
        ?? status?.counts
        ?? { total: 0, staged: 0 }
      const scmFiles = scmWorkingData?.files ?? []
      const workingSignature = useMemo(
        () => JSON.stringify((working?.files ?? []).map((file) => [file.path, file.xy ?? '', file.originalPath ?? ''])),
        [working],
      )

      const pushToast = useCallback((text, kind = 'success') => {
        const id = `${Date.now()}-${Math.random()}`
        setToasts((list) => [...list, { id, text, kind }])
      }, [])

      const dismissToast = useCallback((id) => {
        setToasts((list) => list.filter((toast) => toast.id !== id))
      }, [])

      useEffect(() => {
        writeSettings(settings)
      }, [settings])

      useEffect(() => {
        dialogRef.current?.focus()
      }, [])

      useEffect(() => () => {
        analysisSeq.current += 1
        analysisAbort.current?.abort()
      }, [])

      useEffect(() => {
        if (searchOpen) searchRef.current?.focus()
      }, [searchOpen])

      const trapTab = useCallback((event) => {
        if (event.key !== 'Tab') return
        const root = backdropRef.current
        if (root === null) return
        const modal = root.querySelector('.gg-modal-backdrop .gg-modal')
        const menu = root.querySelector('.gg-menu')
        const scope = modal ?? menu ?? root
        const nodes = Array.from(scope.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )).filter((node) => node.getClientRects().length > 0 || node === document.activeElement)
        if (nodes.length === 0) {
          event.preventDefault()
          dialogRef.current?.focus()
          return
        }
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        const active = document.activeElement
        if (active === dialogRef.current || (scope.contains(active) && !nodes.includes(active))) {
          event.preventDefault()
          const target = event.shiftKey ? last : first
          target.focus()
          return
        }
        if (!scope.contains(active)) {
          event.preventDefault()
          first.focus()
          return
        }
        if (event.shiftKey && active === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && active === last) {
          event.preventDefault()
          first.focus()
        }
      }, [])

      const setSetting = (key, value) => {
        setSettings((current) => ({ ...current, [key]: value }))
      }

      useEffect(() => {
        const onViewportResize = () => setViewportWidth(window.innerWidth)
        window.addEventListener('resize', onViewportResize)
        return () => window.removeEventListener('resize', onViewportResize)
      }, [])

      const displayScmWidth = clampScmWidth(scmWidth, viewportWidth)
      const scmMaxWidth = scmWidthLimit(viewportWidth)
      const bodyGutter = viewportWidth <= 920 ? 8 : 10
      const scmResizerLeft = bodyGutter + displayScmWidth + (bodyGutter - 10) / 2

      const commitScmWidth = (value) => {
        const next = clampScmWidth(value, window.innerWidth)
        setScmWidth(next)
        setSetting('scmWidth', next)
        return next
      }

      const onScmResizePointerDown = (event) => {
        if (event.pointerType === 'mouse' && event.button !== 0) return
        event.preventDefault()
        try { event.currentTarget.setPointerCapture(event.pointerId) } catch {}
        scmDragRef.current = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startWidth: displayScmWidth,
          lastWidth: displayScmWidth,
        }
        setScmResizing(true)
      }

      const onScmResizePointerMove = (event) => {
        const drag = scmDragRef.current
        if (drag === null || drag.pointerId !== event.pointerId) return
        const next = clampScmWidth(drag.startWidth + (event.clientX - drag.startX), window.innerWidth)
        drag.lastWidth = next
        setScmWidth(next)
      }

      const endScmResize = (event) => {
        const drag = scmDragRef.current
        if (drag === null || drag.pointerId !== event.pointerId) return
        try { event.currentTarget.releasePointerCapture?.(drag.pointerId) } catch {}
        scmDragRef.current = null
        setScmResizing(false)
        setScmWidth(drag.lastWidth)
        setSetting('scmWidth', drag.lastWidth)
      }

      const onScmResizeKeyDown = (event) => {
        let next = null
        if (event.key === 'ArrowLeft') next = displayScmWidth - 16
        else if (event.key === 'ArrowRight') next = displayScmWidth + 16
        else if (event.key === 'Home') next = SCM_MIN_WIDTH
        else if (event.key === 'End') next = scmWidthLimit(window.innerWidth)
        if (next === null) return
        event.preventDefault()
        event.stopPropagation()
        commitScmWidth(next)
      }

      const loadWorktrees = useCallback(async () => {
        const seq = ++worktreeSeq.current
        try {
          const value = await call('worktrees', { path: cwd })
          if (seq !== worktreeSeq.current) return
          setWorktrees(value)
          setWorktreesError(null)
          setSelected((previous) => {
            if (typeof previous === 'string' && previous.startsWith('worktree:')) {
              return Array.isArray(value)
                && value.some((item) => `worktree:${item.path}` === previous && (item.counts?.total ?? 0) > 0)
                ? previous
                : null
            }
            return previous
          })
        } catch (reason) {
          if (seq !== worktreeSeq.current) return
          setWorktrees(null)
          setWorktreesError(reason)
          setSelected((previous) => (typeof previous === 'string' && previous.startsWith('worktree:') ? null : previous))
        }
      }, [cwd])

      const load = useCallback(async (quiet = false, overrides = {}) => {
        const seq = ++loadSeq.current
        const selectedRefs = overrides.refs ?? refFilters
        const max = overrides.limit ?? limit
        if (!quiet) {
          setLoading(true)
          setError(null)
        }
        setGraphLoading(true)
        void loadWorktrees()
        try {
          const [overview, graph, workingInfo] = await Promise.all([
            call('overview', { path: cwd }),
            call('graph', {
              path: cwd,
              ref: selectedRefs.length === 1 ? selectedRefs[0] : 'all',
              refs: selectedRefs,
              limit: max,
              remotes: settings.showRemotes,
              tags: settings.showTags,
            }),
            call('working', { path: cwd }).catch(() => null),
          ])
          if (seq !== loadSeq.current) return
          setStatus(overview)
          setGraphData(graph)
          if (workingInfo !== null) setWorking(workingInfo)
          dataLoadedRef.current = true
          setError(null)
          setDataVersion((value) => value + 1)
          setSelected((previous) => {
            if (previous === 'WORKTREE') {
              return (workingInfo?.counts ?? overview.counts).total > 0 ? previous : null
            }
            if (typeof previous === 'string' && previous.startsWith('worktree:')) return previous
            if (typeof previous === 'string' && graph.commits.some((commit) => commit.oid === previous)) return previous
            return null
          })
        } catch (reason) {
          if (seq !== loadSeq.current) return
          if (quiet && dataLoadedRef.current) {
            // A background refresh must not replace a usable graph with an
            // error page; report it once a minute instead.
            if (Date.now() - quietErrorAtRef.current > 60_000) {
              quietErrorAtRef.current = Date.now()
              pushToast(describeError(reason, t), 'error')
            }
          } else {
            setError(reason)
          }
        } finally {
          if (seq === loadSeq.current) {
            setLoading(false)
            setGraphLoading(false)
          }
        }
      }, [cwd, loadWorktrees, refFilters, limit, pushToast, settings.showRemotes, settings.showTags, t])

      useEffect(() => {
        void load(false)
      }, [load])

      useEffect(() => {
        const targetPath = scmSelectedWorktree?.path
        if (targetPath === undefined || targetPath === null || scmSelectedIsCurrent) {
          setScmLinkedWorking(null)
          setScmLinkedLoading(false)
          setScmLinkedError(null)
          return undefined
        }
        let cancelled = false
        setScmLinkedLoading(true)
        setScmLinkedError(null)
        call('working', { path: cwd, worktree: targetPath })
          .then((value) => {
            if (!cancelled) setScmLinkedWorking({ path: targetPath, value })
          })
          .catch((reason) => {
            if (cancelled) return
            setScmLinkedWorking(null)
            setScmLinkedError(describeError(reason, t))
          })
          .finally(() => {
            if (!cancelled) setScmLinkedLoading(false)
          })
        return () => { cancelled = true }
      }, [cwd, dataVersion, scmSelectedIsCurrent, scmSelectedWorktree?.path, t, worktrees])

      useEffect(() => {
        if (refFilters.length === 0 || status === null) return
        const refs = status.refs ?? []
        const next = refFilters.filter((value) => {
          if (value === 'HEAD') return status.detached === true
          if (COMMIT_OID_RE.test(value)) return true
          const selectedRef = refs.find((ref) => ref.full === value)
          if (selectedRef === undefined) return false
          if (selectedRef.type === 'remote' && !settings.showRemotes) return false
          if (selectedRef.type === 'tag' && !settings.showTags) return false
          return true
        })
        if (next.length !== refFilters.length) setRefFilters(next)
      }, [refFilters, status, settings.showRemotes, settings.showTags])

      useEffect(() => {
        if (!settings.autoRefresh) return undefined
        const timer = window.setInterval(() => { void load(true) }, 30_000)
        return () => window.clearInterval(timer)
      }, [load, settings.autoRefresh])

      useEffect(() => {
        const onFocus = () => {
          const now = Date.now()
          if (now - lastFocus.current < 5_000) return
          lastFocus.current = now
          void load(true)
        }
        window.addEventListener('focus', onFocus)
        return () => window.removeEventListener('focus', onFocus)
      }, [load])

      const compareKey = compare.join('|')
      useEffect(() => {
        fileSeq.current += 1
        openFile.current = null
        setDiff(null)
        setDiffLoading(false)
        setActiveFile(null)
        setCompareData(null)
        setCompareLoading(false)
        setCompareError(null)
        setDetail(null)
        setDetailError(null)
        setFileStats({})
        setWorkingLoading(false)
        setWorkingError(null)
        setLinkedWorking(null)
      }, [selected, cwd, compareKey])

      useEffect(() => {
        let cancelled = false
        if (compare.length === 2) {
          setCompareLoading(true)
          call('compare', { path: cwd, from: compare[0], to: compare[1] })
            .then((value) => {
              if (cancelled) return
              setCompareData(value)
              setFileStats(parseDiffStats(value?.text))
            })
            .catch((reason) => {
              if (cancelled) return
              const message = describeError(reason, t)
              setCompareError(message)
              pushToast(message, 'error')
            })
            .finally(() => { if (!cancelled) setCompareLoading(false) })
          return () => { cancelled = true }
        }

        if (selected === null) {
          return () => { cancelled = true }
        }

        if (workingSelected) {
          setWorkingLoading(true)
          call('working', { path: cwd, worktree: linkedPath })
            .then((value) => {
              if (cancelled) return
              if (linkedPath !== undefined) {
                setLinkedWorking({ path: linkedPath, value })
                return
              }
              setWorking(value)
              const list = value?.files ?? []
              void Promise.all(list.map((file) =>
                call('workingDiff', { path: cwd, file: file.path })
                  .then((result) => [file.path, countDiffStats(result?.text)])
                  .catch(() => null)))
                .then((entries) => {
                  if (cancelled) return
                  const next = {}
                  for (const entry of entries) {
                    if (entry !== null) next[entry[0]] = entry[1]
                  }
                  setFileStats(next)
                })
            })
            .catch((reason) => { if (!cancelled) setWorkingError(describeError(reason, t)) })
            .finally(() => { if (!cancelled) setWorkingLoading(false) })
          return () => { cancelled = true }
        }

        setDetailError(null)
        call('commit', { path: cwd, oid: selected })
          .then((value) => { if (!cancelled) setDetail(value) })
          .catch((reason) => {
            if (cancelled) return
            const message = describeError(reason, t)
            setDetailError({ oid: selected, message })
            pushToast(message, 'error')
          })
        call('diff', { path: cwd, oid: selected })
          .then((value) => { if (!cancelled) setFileStats(parseDiffStats(value?.text)) })
          .catch(() => { if (!cancelled) setFileStats({}) })
        return () => { cancelled = true }
      }, [selected, cwd, linkedPath, workingSelected, compareKey, dataVersion, pushToast, t])

      const handleSelectFile = useCallback((file) => {
        openFile.current = file
        setActiveFile(file)
        setDiff(null)
        setDiffLoading(true)
        const seq = ++fileSeq.current
        const action = workingSelected ? 'workingDiff' : 'diff'
        call(action, { path: cwd, oid: workingSelected ? undefined : selected, worktree: linkedPath, file })
          .then((value) => { if (seq === fileSeq.current) setDiff(value) })
          .catch((reason) => { if (seq === fileSeq.current) pushToast(describeError(reason, t), 'error') })
          .finally(() => { if (seq === fileSeq.current) setDiffLoading(false) })
      }, [cwd, selected, linkedPath, workingSelected, pushToast, t])

      useEffect(() => {
        if (lastDiffRefresh.current === dataVersion) return
        lastDiffRefresh.current = dataVersion
        const file = openFile.current
        if (!workingSelected || file === null) return
        const seq = ++fileSeq.current
        call('workingDiff', { path: cwd, worktree: linkedPath, file })
          .then((value) => { if (seq === fileSeq.current) setDiff(value) })
          .catch((reason) => {
            if (seq !== fileSeq.current) return
            if (reason.code === 'not-found') {
              openFile.current = null
              setActiveFile(null)
              setDiff(null)
            }
            pushToast(describeError(reason, t), 'error')
          })
          .finally(() => { if (seq === fileSeq.current) setDiffLoading(false) })
      }, [cwd, dataVersion, linkedPath, pushToast, t, workingSelected])

      useEffect(() => {
        const pending = pendingScmFile.current
        if (pending === null || selected !== pending.key) return
        pendingScmFile.current = null
        handleSelectFile(pending.file)
      }, [selected, handleSelectFile])

      const copyText = useCallback(async (text) => {
        try {
          await navigator.clipboard.writeText(text)
          pushToast(t('copied'), 'success')
        } catch {
          const area = document.createElement('textarea')
          area.value = text
          area.style.position = 'fixed'
          area.style.opacity = '0'
          document.body.append(area)
          area.select()
          try {
            document.execCommand('copy')
            pushToast(t('copied'), 'success')
          } catch {
            pushToast(t('errorUnknown'), 'error')
          } finally {
            area.remove()
          }
        }
      }, [pushToast, t])

      const runAction = useCallback(async (action, payload, successKey, successVars = {}, overrides = {}) => {
        if (busyRef.current) return null
        busyRef.current = true
        setBusy(true)
        setActiveAction(action)
        try {
          const value = await call('action', { path: cwd, op: action, ...payload })
          setDialog(null)
          setMenu(null)
          setCompare([])
          if (successKey !== null) pushToast(t(successKey, successVars), 'success')
          const requestedRefs = overrides.refs
          if (requestedRefs !== undefined) {
            setRefFilters(Array.isArray(requestedRefs)
              ? requestedRefs.filter((value) => typeof value === 'string' && value !== '' && value !== 'all')
              : requestedRefs === 'all' || requestedRefs === '' ? [] : [requestedRefs])
          }
          await load(true, requestedRefs === undefined ? {} : { refs: requestedRefs })
          if (typeof onChanged === 'function') onChanged()
          return value
        } catch (reason) {
          pushToast(describeError(reason, t), 'error')
          return null
        } finally {
          busyRef.current = false
          setBusy(false)
          setActiveAction(null)
        }
      }, [cwd, load, pushToast, t, onChanged])

      const scmAction = async (op, payload, successKey) => {
        if (scmCounts.total === 0) {
          if (successKey === null) pushToast(t('noChanges'), 'error')
          return
        }
        const worktree = scmSelectedWorktree !== null && !scmSelectedIsCurrent
          ? scmSelectedWorktree.path
          : undefined
        await runAction(op, worktree === undefined ? payload : { ...payload, worktree }, successKey)
        setCommitMessage('')
      }

      const scmCommit = () => {
        const message = commitMessage.trim()
        if (message === '') {
          pushToast(t('commitEmpty'), 'error')
          return
        }
        void scmAction('commit', { message }, 'committed')
      }

      const selectWorktreeFile = (key, file) => {
        if (key === 'WORKTREE') setScmActiveFile(file)
        if (selected === key) {
          setCompare([])
          handleSelectFile(file)
        } else {
          pendingScmFile.current = { key, file }
          setCompare([])
          setWorkingError(null)
          setSelected(key)
        }
        const targetRow = Array.from(listRef.current?.querySelectorAll('[data-worktree-row]') ?? [])
          .find((node) => node.getAttribute('data-worktree-row') === key)
        targetRow?.scrollIntoView({ block: 'nearest' })
      }

      const scmSelectFile = (file) => {
        setScmActiveFile(file)
        if (scmSelectedWorktree === null) return
        selectWorktreeFile(worktreeKey(scmSelectedWorktree), file)
      }

      const scmDiscard = (paths, file) => {
        confirmDialog(t('discard'), t('discardConfirmBody', { file }), () => {
          void scmAction('discard', { paths }, 'actionDone')
        }, { danger: true })
      }

      const closeAnalysis = useCallback(() => {
        analysisAbort.current?.abort()
        analysisAbort.current = null
        analysisSeq.current += 1
        setAnalysisOpen(false)
        setAnalysisLoading(false)
        setAnalysisError(null)
      }, [])

      const worktreeAnalysisSignature = useCallback((key) => {
        if (key === 'WORKTREE') return workingSignature
        const item = (worktrees ?? []).find((entry) => `worktree:${entry.path}` === key)
        return item === undefined ? '' : JSON.stringify(item.counts ?? null)
      }, [workingSignature, worktrees])

      const runAnalysis = useCallback((target) => {
        if (analysisLoading || target === null || target === undefined) return
        const controller = new AbortController()
        analysisAbort.current?.abort()
        analysisAbort.current = controller
        const seq = ++analysisSeq.current
        const signature = worktreeAnalysisSignature(target.key)
        setAnalysisTarget(target)
        setAnalysisOpen(true)
        setAnalysisLoading(true)
        setAnalysisError(null)
        setAnalysisResult(null)
        call('analyzeWorking', {
          path: cwd,
          worktree: target.worktree,
          sessionId,
          locale: activeLocale(),
        }, { signal: controller.signal })
          .then((value) => {
            if (seq !== analysisSeq.current) return
            setAnalysisResult({ ...value, targetKey: target.key, workingSignature: signature })
          })
          .catch((reason) => {
            if (seq !== analysisSeq.current || reason?.code === 'aborted' || controller.signal.aborted) return
            setAnalysisError(reason?.code === 'bad-action' ? t('aiHostRestart') : describeError(reason, t))
          })
          .finally(() => {
            if (seq !== analysisSeq.current) return
            analysisAbort.current = null
            setAnalysisLoading(false)
          })
      }, [analysisLoading, cwd, sessionId, t, worktreeAnalysisSignature])

      const openAnalysisFor = useCallback((item) => {
        if (analysisLoading || item === null || typeof item !== 'object') return
        if (!(item.counts?.total > 0)) return
        const key = worktreeKey(item)
        const target = {
          key,
          worktree: item.current ? undefined : item.path,
          label: worktreeLabel(item),
          path: item.path,
          current: item.current === true,
        }
        if (analysisResult !== null && analysisResult.targetKey === key) {
          setAnalysisTarget(target)
          setAnalysisOpen(true)
          return
        }
        runAnalysis(target)
      }, [analysisLoading, analysisResult, runAnalysis, worktreeKey, worktreeLabel])

      const menuAt = (event, items) => {
        event.preventDefault()
        event.stopPropagation()
        const rect = event.currentTarget?.getBoundingClientRect?.()
        setMenu({
          x: event.clientX || (rect ? rect.right - 240 : 240),
          y: event.clientY || (rect ? rect.bottom + 4 : 120),
          items,
        })
      }

      const openWorktreeConversations = (event, item, sessions) => {
        if (!Array.isArray(sessions) || sessions.length === 0) return
        setWorktreeSessionPicker({ item, sessions })
      }

      const createWorktreeConversation = async (worktreePath) => {
        if (typeof worktreePath !== 'string' || worktreePath === '') {
          throw new ApiError('workspace-unknown', 'A worktree path is required.')
        }
        const created = await call('createWorktreeSession', { path: cwd, worktree: worktreePath })
        if (typeof created?.sessionId !== 'string' || created.sessionId === '') {
          throw new ApiError('session-create', 'DSH returned no Session id.')
        }
        return created.sessionId
      }

      const removeWorktree = async (item) => {
        if (busyRef.current) return
        const worktreePath = typeof item?.path === 'string' ? item.path : ''
        if (worktreePath === '') return
        const name = item?.branch || item?.name || worktreePath
        busyRef.current = true
        setBusy(true)
        setActiveAction('deleteWorktree')
        try {
          const result = await call('deleteWorktree', { path: cwd, worktree: worktreePath })
          setDialog(null)
          setMenu(null)
          if (selected === `worktree:${worktreePath}`) {
            setSelected(null)
            setCompare([])
          }
          if (scmWorktreePath === worktreePath) {
            setScmWorktreePath(null)
            setScmActiveFile(null)
            setCommitMessage('')
          }
          if (typeof result?.workspaceRemovalWarning === 'string' && result.workspaceRemovalWarning !== '') {
            pushToast(t('worktreeWorkspaceCleanupFailed', { reason: result.workspaceRemovalWarning }), 'error')
          } else {
            pushToast(t('worktreeDeleted', { name }), 'success')
          }
          await load(true, {})
          if (typeof onChanged === 'function') onChanged()
        } catch (error) {
          pushToast(describeError(error, t), 'error')
        } finally {
          busyRef.current = false
          setBusy(false)
          setActiveAction(null)
        }
      }

      const askDeleteWorktree = async (item) => {
        const worktreePath = typeof item?.path === 'string' ? item.path : ''
        if (worktreePath === '') return
        try {
          const checked = await call('deleteWorktree', {
            path: cwd,
            worktree: worktreePath,
            checkOnly: true,
          })
          const body = h(DeleteWorktreeDialogBody, {
            path: typeof checked?.path === 'string' && checked.path !== '' ? checked.path : worktreePath,
            branch: typeof checked?.branch === 'string' && checked.branch !== ''
              ? checked.branch
              : (item?.branch || t('detached')),
            workspace: checked?.workspace === true,
            t,
          })
          confirmDialog(
            t('deleteWorktreeTitle'),
            body,
            () => { void removeWorktree(item) },
            {
              bodyClassName: 'gg-worktree-delete-body',
              danger: true,
              requireCheck: true,
              checkLabel: t('deleteWorktreeCheck'),
              confirmLabel: t('deleteWorktreeConfirm'),
            },
          )
        } catch (error) {
          pushToast(describeError(error, t), 'error')
        }
      }

      const openWorktreeMenu = (event, item) => {
        const worktreePath = typeof item?.path === 'string' ? item.path : ''
        const label = item?.branch || item?.name || worktreePath
        const deleteDisabled = worktreePath === '' || item?.prunable === true
          || item?.main === true || item?.current === true
        const deleteTitle = item?.main === true
          ? t('errorWorktreeMain')
          : item?.current === true ? t('errorWorktreeCurrent') : undefined
        menuAt(event, [
          { kind: 'head', label: label || t('worktree') },
          {
            label: t('newWorktreeConversation'),
            icon: 'conversation',
            disabled: worktreePath === '' || item?.prunable === true,
            onClick: () => {
              void (async () => {
                try {
                  const sessionId = await createWorktreeConversation(worktreePath)
                  onOpenConversation?.(sessionId)
                } catch (error) {
                  pushToast(t('worktreeConversationCreateFailed', { reason: describeError(error, t) }), 'error')
                }
              })()
            },
          },
          { kind: 'sep' },
          {
            label: t('deleteWorktree'),
            icon: 'trash',
            danger: true,
            disabled: deleteDisabled,
            title: deleteTitle,
            onClick: () => { void askDeleteWorktree(item) },
          },
        ])
      }

      const confirmDialog = (title, body, onConfirm, options = {}) => {
        setDialog({
          kind: 'confirm',
          title,
          body,
          bodyClassName: options.bodyClassName ?? '',
          confirmLabel: options.confirmLabel ?? t('confirm'),
          danger: options.danger === true,
          requireCheck: options.requireCheck === true,
          checkLabel: options.checkLabel,
          onConfirm,
        })
      }

      const askCreateBranch = (startPoint, options = {}) => {
        setDialog({
          kind: 'branch',
          titleKey: options.titleKey ?? 'createBranchHere',
          checkoutTitleKey: options.checkoutTitleKey ?? 'createBranchCheckoutHere',
          label: t('branchName'),
          placeholder: t('branchNamePlaceholder'),
          initial: options.initial ?? '',
          startPoint,
          checkout: options.checkout === true,
        })
      }

      const askCreateTag = (startPoint) => {
        setDialog({ kind: 'tag', startPoint })
      }

      const checkoutCommit = (commit) => {
        confirmDialog(t('confirmCheckoutTitle'), t('confirmCheckoutBody', { short: commit.short }), () => {
          void runAction('checkoutCommit', { oid: commit.oid }, 'switched', { name: commit.short }, { refs: [] })
        })
      }

      const checkoutRef = (ref) => {
        const run = () => {
          void runAction('checkoutRef', { ref: ref.full }, 'switched', { name: ref.name }, { refs: [] })
        }
        if (ref.type === 'local') run()
        else confirmDialog(t('confirmCheckoutTitle'), t('confirmCheckoutBody', { short: ref.name }), run)
      }

      const mergeRef = (ref) => {
        confirmDialog(t('confirmMergeTitle'), t('confirmMergeBody', { name: ref.name }), () => {
          void runAction('merge', { ref: ref.full }, 'merged', { name: ref.name })
        })
      }

      const rebaseRef = (ref) => {
        confirmDialog(t('confirmRebaseTitle'), t('confirmRebaseBody', { name: ref.name }), () => {
          void runAction('rebase', { ref: ref.full }, 'rebased', { name: ref.name })
        })
      }

      const deleteRef = (ref, force = false) => {
        if (ref.type === 'tag') {
          confirmDialog(t('deleteTag'), t('deleteTagBody', { name: ref.name }), () => {
            void runAction('deleteTag', { name: ref.shortName }, 'tagDeleted', { name: ref.name }, { refs: [] })
          }, { danger: true, confirmLabel: t('deleteTag') })
          return
        }
        confirmDialog(t('deleteBranch'), t('deleteBranchBody', { name: ref.name }), () => {
          void runAction('deleteBranch', { name: ref.shortName, force }, 'branchDeleted', { name: ref.name }, { refs: [] })
        }, { danger: true, confirmLabel: force ? t('forceDelete') : t('deleteBranch') })
      }

      const renameRef = (ref) => {
        setDialog({
          kind: 'branch',
          title: t('renameBranch'),
          label: t('branchName'),
          placeholder: ref.name,
          initial: ref.name,
          renameFrom: ref.shortName,
        })
      }

      const openCommitMenu = (event, commit) => {
        menuAt(event, [
          { kind: 'head', label: commit.short },
          { label: t('checkoutCommit'), icon: 'branch', onClick: () => checkoutCommit(commit) },
          { label: t('createBranchHere'), icon: 'branchPlus', onClick: () => askCreateBranch(commit.oid) },
          { label: t('createBranchCheckoutHere'), icon: 'branchPlus', onClick: () => askCreateBranch(commit.oid, { checkout: true }) },
          { label: t('tagHere'), icon: 'tag', onClick: () => askCreateTag(commit.oid) },
          { kind: 'sep' },
          { label: t('merge'), icon: 'merge', onClick: () => {
            confirmDialog(t('confirmMergeTitle'), t('confirmMergeBody', { name: commit.short }), () => {
              void runAction('merge', { ref: commit.oid }, 'merged', { name: commit.short })
            })
          } },
          { label: t('rebase'), icon: 'rebase', onClick: () => {
            confirmDialog(t('confirmRebaseTitle'), t('confirmRebaseBody', { name: commit.short }), () => {
              void runAction('rebase', { ref: commit.oid }, 'rebased', { name: commit.short })
            })
          } },
          { label: t('cherryPick'), icon: 'cherryPick', onClick: () => {
            confirmDialog(t('confirmCherryPickTitle'), t('confirmCherryPickBody', { short: commit.short }), () => {
              void runAction('cherryPick', { oid: commit.oid }, 'cherryPicked', { short: commit.short })
            })
          } },
          { label: t('revert'), icon: 'revert', onClick: () => {
            confirmDialog(t('confirmRevertTitle'), t('confirmRevertBody', { short: commit.short }), () => {
              void runAction('revert', { oid: commit.oid }, 'reverted', { short: commit.short })
            })
          } },
          { kind: 'head', label: t('reset') },
          { label: t('resetSoft'), onClick: () => confirmReset('soft', commit) },
          { label: t('resetMixed'), onClick: () => confirmReset('mixed', commit) },
          { label: t('resetHard'), danger: true, onClick: () => confirmReset('hard', commit) },
          { kind: 'sep' },
          { label: t('selectForCompare'), icon: 'diff', onClick: () => setCompare([commit.oid]) },
          { label: t('copyHash'), icon: 'copy', onClick: () => { void copyText(commit.oid) } },
        ])
      }

      const confirmReset = (mode, commit) => {
        const body = `${t('resetBody', { short: commit.short })}${mode === 'hard' ? `\n\n${t('resetHardWarning')}` : ''}`
        confirmDialog(t('resetTitle'), body, () => {
          void runAction('reset', { oid: commit.oid, mode }, 'resetDone', { short: commit.short })
        }, {
          danger: mode === 'hard',
          requireCheck: mode === 'hard',
          checkLabel: t('resetHardCheck'),
          confirmLabel: mode === 'hard' ? t('resetHard') : t('reset'),
        })
      }

      const openRefMenu = (event, ref) => {
        const isCurrentBranch = ref.type === 'local' && ref.current === true
        const items = [{ kind: 'head', label: ref.name }]
        if (isCurrentBranch) {
          items.push(
            {
              label: activeAction === 'pull' ? t('pulling') : t('pull'),
              icon: 'pull',
              disabled: busy,
              onClick: () => { void runAction('pull', {}, 'pulled') },
            },
            {
              label: activeAction === 'push' ? t('pushing') : t('push'),
              icon: 'push',
              disabled: busy,
              onClick: () => { void runAction('push', { branch: ref.shortName ?? ref.name }, 'pushed') },
            },
            { kind: 'sep' },
          )
        }
        items.push(
          { label: t('checkout'), icon: 'branch', onClick: () => checkoutRef(ref) },
          { label: t('merge'), icon: 'merge', onClick: () => mergeRef(ref) },
          { label: t('rebase'), icon: 'rebase', onClick: () => rebaseRef(ref) },
          { label: t('copyRef'), icon: 'copy', onClick: () => { void copyText(ref.full) } },
        )
        if (ref.type === 'local') {
          items.push({ kind: 'sep' })
          items.push({ label: t('renameBranch'), onClick: () => renameRef(ref) })
          items.push({ label: t('deleteBranch'), danger: true, onClick: () => deleteRef(ref, false) })
          items.push({ label: t('forceDelete'), danger: true, onClick: () => deleteRef(ref, true) })
        } else if (ref.type === 'tag') {
          items.push({ kind: 'sep' })
          items.push({ label: t('deleteTag'), danger: true, onClick: () => deleteRef(ref, false) })
        }
        menuAt(event, items)
      }

      const handleRowClick = (event, commit) => {
        if (event.ctrlKey || event.metaKey) {
          if (compare.length === 0) setSelected(commit.oid)
          setCompare((current) => {
            if (current.includes(commit.oid)) return current.filter((oid) => oid !== commit.oid)
            if (current.length >= 2) return [current[1], commit.oid]
            return [...current, commit.oid]
          })
          return
        }
        if (compare.length > 0) {
          setCompare([])
          setSelected(commit.oid)
          return
        }
        if (selected === commit.oid) {
          setSelected(null)
          return
        }
        setSelected(commit.oid)
      }

      const handleTagConfirm = (name, message) => {
        const startPoint = dialog?.startPoint ?? 'HEAD'
        setDialog(null)
        void runAction('createTag', { name, message, oid: startPoint }, 'tagCreated', { name })
      }

      const handleBranchConfirm = (name) => {
        const current = dialog
        setDialog(null)
        if (current?.renameFrom !== undefined) {
          void runAction('renameBranch', { oldName: current.renameFrom, newName: name }, 'branchRenamed', {}, { refs: [] })
        } else {
          const checkout = current?.checkout === true
          void runAction(
            checkout ? 'createBranchCheckout' : 'createBranch',
            { name, startPoint: current?.startPoint ?? 'HEAD' },
            checkout ? 'branchCreatedCheckout' : 'branchCreated',
            { name },
            { refs: [] },
          )
        }
      }

      useEffect(() => {
        const onKey = (event) => {
          const target = event.target
          const inField = target instanceof HTMLElement
            && (target.tagName === 'TEXTAREA' || target.isContentEditable
              || (target.tagName === 'INPUT' && target.getAttribute('role') !== 'combobox'))
          if (event.key === 'Escape') {
            if (menu !== null) {
              event.preventDefault()
              setMenu(null)
            } else if (dialog !== null) {
              event.preventDefault()
              if (!busy) setDialog(null)
            } else if (worktreeSessionPicker !== null) {
              event.preventDefault()
              setWorktreeSessionPicker(null)
            } else if (analysisOpen) {
              event.preventDefault()
              closeAnalysis()
            } else if (settingsOpen) {
              event.preventDefault()
              setSettingsOpen(false)
            } else if (!inField && !busy) {
              event.preventDefault()
              onClose()
            }
            return
          }
          if (event.key === 'Tab') {
            trapTab(event)
            return
          }
          if (event.key === 'F5') {
            event.preventDefault()
            void load(false)
            return
          }
          if (event.key === '/' && !inField && !event.ctrlKey && !event.metaKey && !event.altKey) {
            event.preventDefault()
            if (searchOpen) searchRef.current?.focus()
            else setSearchOpen(true)
          }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [analysisOpen, busy, closeAnalysis, dialog, load, menu, onClose, searchOpen, settingsOpen, trapTab, worktreeSessionPicker])

      const rowsInfo = useMemo(() => computeLanes(graphData?.commits ?? []), [graphData])
      const visibleRows = useMemo(() => {
        const query = search.trim().toLowerCase()
        if (query === '') return rowsInfo.rows
        return rowsInfo.rows.filter(({ commit }) =>
          commit.subject.toLowerCase().includes(query)
          || commit.authorName.toLowerCase().includes(query)
          || commit.oid.toLowerCase().includes(query)
          || commit.short.toLowerCase().includes(query)
          || commit.refs.some((ref) => ref.name.toLowerCase().includes(query)))
      }, [rowsInfo, search])

      const refs = status?.refs ?? []
      const localRefs = refs.filter((ref) => ref.type === 'local')
      const remoteRefs = refs.filter((ref) => ref.type === 'remote')
      const tagRefs = refs.filter((ref) => ref.type === 'tag')
      const selectedRefFilters = refFilters.filter((value) => typeof value === 'string' && value !== '' && value !== 'all')
      const filterLabels = selectedRefFilters.map((value) => {
        if (value === 'HEAD') return t('detached')
        const selectedRef = refs.find((ref) => ref.full === value)
        if (selectedRef !== undefined) return displayRefName(selectedRef)
        return COMMIT_OID_RE.test(value) ? value.slice(0, 8) : value
      })
      const MAX_FILTER_LABELS = 4
      const refLabel = filterLabels.length === 0
        ? t('allBranches')
        : filterLabels.length > MAX_FILTER_LABELS
          ? `${filterLabels.slice(0, MAX_FILTER_LABELS).join(t('listSeparator'))} +${filterLabels.length - MAX_FILTER_LABELS}`
          : filterLabels.join(t('listSeparator'))
      const toggleRefFilter = (value) => {
        if (typeof value !== 'string' || value === '' || value === 'all') return
        setRefFilters((current) => current.includes(value)
          ? current.filter((item) => item !== value)
          : [...current, value])
      }
      const removeRefTypeFilter = (type) => {
        setRefFilters((current) => current.filter((value) => {
          const selectedRef = refs.find((ref) => ref.full === value)
          return selectedRef?.type !== type
        }))
      }
      const totalChanges = (working?.counts ?? status?.counts)?.total ?? 0
      const operation = status?.operation?.[0]
      const keepRef = (ref) => (ref.type !== 'remote' || settings.showRemotes)
        && (ref.type !== 'tag' || settings.showTags)
      const currentWorktree = worktrees?.find((item) => item.current) ?? {
        path: status?.root ?? cwd,
        name: status?.name ?? '',
        oid: status?.shortHead
          ? rowsInfo.rows.find(({ commit }) => commit.oid.startsWith(status.shortHead))?.commit.oid ?? null
          : null,
        branch: status?.branch || null,
        current: true,
        main: null,
      }
      const dirtyWorktrees = (worktrees ?? []).filter((item) => !item.current && item.counts?.total > 0)
      if (totalChanges > 0) dirtyWorktrees.unshift({ ...currentWorktree, counts: { total: totalChanges } })
      const worktreesByHead = new Map()
      const detachedRows = []
      const visibleByOid = new Map(visibleRows.map((row) => [row.commit.oid, row]))
      for (const item of dirtyWorktrees) {
        if (visibleByOid.has(item.oid)) {
          if (!worktreesByHead.has(item.oid)) worktreesByHead.set(item.oid, { items: [], lanes: [] })
          worktreesByHead.get(item.oid).items.push(item)
        } else detachedRows.push(item)
      }
      let laneCount = rowsInfo.laneCount
      for (const [oid, group] of worktreesByHead) {
        group.lanes = assignWorktreeLanes(visibleByOid.get(oid), group.items.length)
        laneCount = Math.max(laneCount, group.lanes.at(-1) + 1)
      }
      const laneWidth = laneCount * 16 + 12
      const detailAnchorOid = compare.length === 2 ? (selected ?? compare[0]) : selected
      const detailRowInfo = rowsInfo.rows.find((row) => row.commit.oid === detailAnchorOid)
      const detailLaneColor = detailRowInfo === undefined ? undefined : laneColor(detailRowInfo.nodeLane)
      // A linked worktree's checked-out branch is still a local ref, but the
      // chip should mark the checkout as a worktree even when it is clean and
      // has no dashed working row above its commit.
      const linkedWorktreeBranches = new Set((worktrees ?? [])
        .filter((item) => item.main === false && typeof item.branch === 'string' && item.branch !== '')
        .map((item) => item.branch))
      const markWorktreeRefs = (list) => list.map((ref) =>
        ref.type === 'local' && linkedWorktreeBranches.has(ref.name) ? { ...ref, worktree: true } : ref)
      // A local branch shown on a dashed worktree row above the commit is
      // already represented there, so neither the commit row nor its detail
      // pane should show it again (or pair it with a same-tip remote ref).
      const displayedBranchesAt = (oid) => new Set((worktreesByHead.get(oid)?.items ?? [])
        .filter((item) => item.branch !== null)
        .map((item) => item.branch))
      const detailProps = {
        status,
        refColor: detailLaneColor,
        detail: detail === null || workingSelected || detail.oid !== selected
          ? null
          : {
            ...detail,
            refs: markWorktreeRefs(resolveDecorations(detail.refs, refs).filter((ref) =>
              keepRef(ref) && !(ref.type === 'local' && displayedBranchesAt(detail.oid).has(ref.name)))),
          },
        detailError: detailError !== null && detailError.oid === selected ? detailError.message : null,
        working,
        workingError,
        fileStats,
        diff,
        diffLoading,
        activeFile,
        compare,
        compareData,
        compareLoading,
        compareError,
        onSelectFile: handleSelectFile,
        onCloseDiff: () => {
          fileSeq.current += 1
          openFile.current = null
          setActiveFile(null)
          setDiff(null)
          setDiffLoading(false)
        },
        onCloseCompare: () => setCompare([]),
        onRefContextMenu: openRefMenu,
        onSelectCommit: (oid) => {
          setCompare([])
          if (!rowsInfo.rows.some((row) => row.commit.oid === oid)) {
            if (selectedRefFilters.length > 0) setRefFilters([])
            if (search.trim() !== '') setSearch('')
          }
          setSelected(oid)
        },
      }

      const selectScmWorktree = (item) => {
        if (item === null || item === undefined || item.prunable || item.counts === null) return
        if (item.path !== scmSelectedPath) setCommitMessage('')
        setScmWorktreePath(item.path)
        setScmActiveFile(null)
      }

      const kindLabels = {
        local: t('refKindLocal'),
        remote: t('refKindRemote'),
        tag: t('refKindTag'),
        head: t('refKindHead'),
        commit: t('refKindCommit'),
      }
      const groupLabels = {
        local: t('localBranches'),
        remote: t('remoteBranches'),
        tag: t('tags'),
      }
      const branchOptions = [
        { value: 'all', label: t('allBranches'), kind: 'all', group: null },
        ...(status?.detached
          ? [{
            value: 'HEAD',
            label: t('detached'),
            title: 'HEAD',
            searchText: `HEAD ${t('detached')}`,
            kind: 'head',
            kindLabel: kindLabels.head,
            group: null,
          }]
          : []),
        ...selectedRefFilters
          .filter((value) => COMMIT_OID_RE.test(value))
          .map((value) => ({
            value,
            label: value.slice(0, 8),
            title: value,
            searchText: value,
            kind: 'commit',
            kindLabel: kindLabels.commit,
            group: null,
          })),
        ...localRefs.map((ref) => ({
          value: ref.full,
          label: ref.name,
          title: ref.full,
          searchText: `${ref.name} ${ref.full}`,
          kind: 'local',
          kindLabel: kindLabels.local,
          group: 'local',
          groupLabel: groupLabels.local,
        })),
        ...(settings.showRemotes
          ? remoteRefs.map((ref) => {
            const label = displayRefName(ref)
            return {
              value: ref.full,
              label,
              title: ref.full,
              searchText: `${label} ${ref.shortName ?? ref.name ?? ''} ${ref.full}`,
              kind: 'remote',
              kindLabel: kindLabels.remote,
              group: 'remote',
              groupLabel: groupLabels.remote,
            }
          })
          : []),
        ...(settings.showTags
          ? tagRefs.map((ref) => ({
            value: ref.full,
            label: ref.name,
            title: ref.full,
            searchText: `${ref.name} ${ref.full}`,
            kind: 'tag',
            kindLabel: kindLabels.tag,
            group: 'tag',
            groupLabel: groupLabels.tag,
          }))
          : []),
      ]
      const optionGroupCount = (group) => branchOptions.filter((option) => option.group === group).length
      const branchSelect = h(BranchCombobox, {
        prefix: `${t('branches')}:`,
        ariaLabel: t('branches'),
        value: selectedRefFilters,
        displayLabel: refLabel,
        options: branchOptions,
        placeholder: t('branchFilterPlaceholder'),
        emptyLabel: t('branchFilterEmpty'),
        onChange: setRefFilters,
        hintLabel: t('branchFilterHint'),
        doneLabel: t('branchFilterDone'),
        allLabel: t('allBranches'),
        selectedTemplate: t('branchFilterSelected'),
        navItems: [
          {
            key: 'all',
            kind: 'all',
            label: t('allBranches'),
            group: null,
            count: localRefs.length
              + (settings.showRemotes ? remoteRefs.length : 0)
              + (settings.showTags ? tagRefs.length : 0),
          },
          { key: 'local', kind: 'local', label: t('localBranches'), group: 'local', count: optionGroupCount('local') },
          { key: 'remote', kind: 'remote', label: t('remoteBranches'), group: 'remote', count: optionGroupCount('remote') },
          { key: 'tag', kind: 'tag', label: t('tags'), group: 'tag', count: optionGroupCount('tag') },
        ],
      })

      const renderWorkingRow = (item, row, activeLanes = []) => {
        const key = worktreeKey(item)
        const lane = activeLanes.at(-1)
        return h(Fragment, { key },
          h('button', {
            type: 'button',
            className: 'gg-row gg-working-row',
            'data-worktree-row': key,
            'data-selected': selected === key ? 'true' : undefined,
            'data-compact': settings.compact ? 'true' : undefined,
            'aria-expanded': selected === key,
            onClick: () => {
              setCompare([])
              setWorkingError(null)
              setSelected(selected === key ? null : key)
              if (item.path !== scmSelectedPath) {
                setCommitMessage('')
                setScmWorktreePath(item.path)
                setScmActiveFile(null)
              }
            },
            title: item.path,
          },
          h('span', { className: 'gg-lane-cell' }, h(WorkingLane, {
            row,
            activeLanes,
            laneCount,
            height: settings.compact ? 24 : 38,
            show: settings.showGraph,
          })),
          h('span', { className: 'gg-row-main' }, h('span', { className: 'gg-row-title' },
             h('span', {
               className: 'gg-ref-chip',
               'data-type': 'local',
               'data-current': item.current ? 'true' : undefined,
               style: lane === undefined ? undefined : { '--gg-ref-color': laneColor(lane) },
               onContextMenu: typeof item.branch === 'string' && item.branch !== ''
                 ? (event) => openRefMenu(event, {
                   name: item.branch,
                   shortName: item.branch,
                   full: `refs/heads/${item.branch}`,
                   type: 'local',
                   current: item.current === true,
                 })
                 : undefined,
             },
              h(WorktreeIcon, { size: 13 }),
              h('span', { className: 'gg-ref-label' }, worktreeLabel(item))),
            item.main === null ? null : h('span', { className: 'gg-worktree-row-kind' }, t(item.main ? 'mainWorktree' : 'linkedWorktree')),
            h('span', { className: 'gg-subject' }, t('workingCount', { count: item.counts.total })))),
          h('span', { className: 'gg-row-date' }),
          h('span', { className: 'gg-row-author' }),
          h('span', { className: 'gg-row-side' }, h(Icon, { name: 'chevron', size: 13 }))),
          detailAnchorOid === key ? h(DetailPane, {
            ...detailProps,
            worktree: item,
            working: item.current ? working : linkedWorking?.path === item.path ? linkedWorking.value : null,
            lanesBefore: settings.showGraph ? row?.before : undefined,
            workingLinkLanes: settings.showGraph ? activeLanes : [],
            onAnalyzeWorktree: item.counts.total > 0 ? () => openAnalysisFor(item) : undefined,
            analyzeLoading: analysisLoading && analysisTarget?.key === key,
            analyzeActive: analysisOpen && analysisTarget?.key === key,
          }) : null)
      }

      const commitRows = visibleRows.map((row) => {
        const { commit } = row
        const { items, lanes } = worktreesByHead.get(commit.oid) ?? { items: [], lanes: [] }
        const displayedBranches = displayedBranchesAt(commit.oid)
        const commitRefs = markWorktreeRefs(resolveDecorations(commit.refs, refs).filter((ref) =>
          keepRef(ref) && !(ref.type === 'local' && displayedBranches.has(ref.name))))
        const rowButton = h('button', {
          type: 'button',
          className: 'gg-row',
          'data-commit-row': commit.oid,
          'data-selected': selected === commit.oid && compare.length !== 2 ? 'true' : undefined,
          'data-compare': compare.includes(commit.oid) ? 'true' : undefined,
          'data-compact': settings.compact ? 'true' : undefined,
          onClick: (event) => handleRowClick(event, commit),
          onContextMenu: (event) => openCommitMenu(event, commit),
          title: `${commit.short} ${commit.subject}`,
        },
        h('span', { className: 'gg-lane-cell' }, h(GraphLanes, {
          row,
          height: settings.compact ? 24 : 38,
          laneCount,
          show: settings.showGraph,
          worktreeLanes: lanes,
        })),
        h('span', { className: 'gg-row-main' },
          h('span', { className: 'gg-row-title' },
            commitRefs.length > 0 ? h(RefChips, {
              refs: commitRefs,
              max: 3,
              color: laneColor(row.nodeLane),
              onRefClick: (ref) => {
                if (typeof ref.full === 'string' && ref.full !== '') toggleRefFilter(ref.full)
              },
              onRefContextMenu: openRefMenu,
            }) : null,
            h('span', { className: 'gg-subject' }, commit.subject || `(${commit.short})`))),
        h('span', {
          className: 'gg-row-date',
          title: formatDate(commit.committerTime || commit.authorTime, false),
        }, formatDate(commit.committerTime || commit.authorTime, settings.relativeDates)),
        h('span', { className: 'gg-row-author', title: commit.authorName }, commit.authorName),
        h('span', { className: 'gg-row-side' },
          h('span', { className: 'gg-hash' }, commit.short)))
        const detail = detailAnchorOid === commit.oid
          ? h(DetailPane, {
            ...detailProps,
            laneRow: settings.showGraph ? row : undefined,
            onContextMenu: (event) => openCommitMenu(event, commit),
          })
          : null
        return h(Fragment, { key: commit.oid }, items.map((item, index) => renderWorkingRow(item, row, lanes.slice(0, index + 1))), rowButton, detail)
      })

      const errorView = error === null ? null : h('div', { className: 'gg-center' },
        h('div', { className: 'gg-empty-icon' }, h(Icon, { name: 'alert', size: 21 })),
        h('strong', null, error.code === 'not-a-repo' ? t('notRepo') : t('errorTitle')),
        h('span', null, error.code === 'not-a-repo' ? t('notRepoHint') : describeError(error, t)),
        h('button', {
          type: 'button',
          className: 'gg-btn primary',
          onClick: () => { void load(false) },
          style: { marginTop: '4px' },
        }, t('retry')))
      const analysisStale = analysisResult !== null
        && analysisResult.workingSignature !== worktreeAnalysisSignature(analysisResult.targetKey)
      const sidebarCollapsed = settings.scmCollapsed === true
      const graphToolbar = h('div', { className: 'gg-toolbar' },
        h('button', {
          type: 'button',
          className: 'gg-scm-toggle',
          title: sidebarCollapsed ? t('expandScm') : t('collapseScm'),
          'aria-label': sidebarCollapsed ? t('expandScm') : t('collapseScm'),
          'aria-expanded': !sidebarCollapsed,
          onClick: () => setSetting('scmCollapsed', !sidebarCollapsed),
        }, h('span', {
          className: 'gg-scm-toggle-icon',
          'aria-hidden': true,
          style: { '--gg-scm-toggle-icon': `url("${sidebarCollapsed ? SIDEBAR_OPEN_ICON : SIDEBAR_COLLAPSE_ICON}")` },
        })),
        branchSelect,
        h('label', { className: 'gg-check' },
          h('input', {
            type: 'checkbox',
            checked: settings.showRemotes,
            onChange: (event) => {
              const checked = event.target.checked
              if (!checked) removeRefTypeFilter('remote')
              setSetting('showRemotes', checked)
            },
          }),
          h('span', null, t('showRemotes'))),
        h('label', { className: 'gg-check' },
          h('input', {
            type: 'checkbox',
            checked: settings.showTags,
            onChange: (event) => {
              const checked = event.target.checked
              if (!checked) removeRefTypeFilter('tag')
              setSetting('showTags', checked)
            },
          }),
          h('span', null, t('showTags'))),
        h('span', { className: 'gg-toolbar-spacer' }),
        h('div', { className: 'gg-toolbar-right' },
          status?.isRepo ? h(Fragment, null,
            h(ToolButton, {
              icon: 'fetch',
              label: activeAction === 'fetch' ? t('fetching') : t('fetch'),
              disabled: busy || status === null,
              active: activeAction === 'fetch',
              onClick: () => { void runAction('fetch', {}, 'fetched') },
            }),
            h('span', { className: 'gg-divider' })) : null,
          searchOpen || search !== ''
            ? h('label', { className: 'gg-search' },
              h(Icon, { name: 'search', size: 14 }),
              h('input', {
                ref: searchRef,
                value: search,
                placeholder: t('search'),
                'aria-label': t('search'),
                onChange: (event) => setSearch(event.target.value),
                onKeyDown: (event) => {
                  if (event.key === 'Escape') {
                    event.stopPropagation()
                    if (search !== '') setSearch('')
                    else {
                      setSearchOpen(false)
                      event.currentTarget.blur()
                    }
                  }
                },
              }))
            : null,
          h(ToolButton, {
            icon: 'search',
            label: t('searchShort'),
            active: searchOpen || search !== '',
            onClick: () => {
              if (searchOpen) {
                setSearch('')
                setSearchOpen(false)
              } else {
                setSearchOpen(true)
              }
            },
          }),
          h(ToolButton, {
            icon: 'settings',
            label: t('settings'),
            active: settingsOpen,
            onClick: () => setSettingsOpen((value) => !value),
          }),
          h(ToolButton, {
            icon: 'refresh',
            label: graphLoading ? t('refreshing') : t('refresh'),
            disabled: graphLoading || busy,
            onClick: () => { void load(false) },
          })))
      const body = errorView !== null
        ? errorView
        : loading && status === null
          ? h('div', { className: 'gg-center' }, h('div', { className: 'gg-spinner' }), t('loading'))
          : h(Fragment, null,
            h('div', {
              className: 'gg-scm-shell',
              'data-collapsed': sidebarCollapsed ? 'true' : undefined,
              'data-resizing': scmResizing ? 'true' : undefined,
              'aria-hidden': sidebarCollapsed ? 'true' : undefined,
            }, h(ScmColumn, {
              counts: scmCounts,
              working: scmWorkingData,
              workingLoading: scmWorkingBusy,
              workingError: scmWorkingErrorText,
              message: commitMessage,
              onMessage: setCommitMessage,
              onCommit: scmCommit,
              onStage: (paths) => { void scmAction('stage', { paths }, 'staged') },
              onUnstage: (paths) => { void scmAction('unstage', { paths }, 'unstaged') },
              onStageAll: () => {
                const paths = scmFiles.filter((file) => !file.staged).map((file) => file.path)
                if (paths.length > 0) { void scmAction('stage', { paths }, 'staged') }
              },
              onUnstageAll: () => {
                const paths = scmFiles.filter((file) => file.staged).map((file) => file.path)
                if (paths.length > 0) { void scmAction('unstage', { paths }, 'unstaged') }
              },
              onDiscard: scmDiscard,
              onSelectFile: scmSelectFile,
              selectedFile: scmActiveFile,
              busy,
              worktrees,
              worktreesError,
              activeWorktreePath: scmSelectedPath,
              onSelectWorktree: selectScmWorktree,
              onOpenConversation,
              onOpenWorktreeConversations: openWorktreeConversations,
              onWorktreeContextMenu: openWorktreeMenu,
              t,
            })),
            h('button', {
              type: 'button',
              className: 'gg-scm-resizer',
              role: 'separator',
              'aria-orientation': 'vertical',
              'aria-label': t('resizeScm'),
              title: t('resizeScm'),
              'aria-valuemin': SCM_MIN_WIDTH,
              'aria-valuemax': scmMaxWidth,
              'aria-valuenow': displayScmWidth,
              'data-active': scmResizing ? 'true' : undefined,
              'data-collapsed': sidebarCollapsed ? 'true' : undefined,
              style: { left: `${scmResizerLeft}px` },
              onPointerDown: onScmResizePointerDown,
              onPointerMove: onScmResizePointerMove,
              onPointerUp: endScmResize,
              onPointerCancel: endScmResize,
              onLostPointerCapture: endScmResize,
              onKeyDown: onScmResizeKeyDown,
            }),
            h('div', { className: 'gg-main' },
              graphToolbar,
              selectedRefFilters.length > 0 || compare.length > 0 || operation !== undefined
                ? h('div', { className: 'gg-banner' },
                  h(Icon, { name: 'branch', size: 13 }),
                  h('span', null,
                    selectedRefFilters.length > 0 ? t('filteredBy', { name: refLabel }) : '',
                    selectedRefFilters.length > 0 && compare.length > 0 ? ' · ' : '',
                    compare.length === 1 ? t('compareHint') : compare.length === 2 ? t('compareTitle', {
                      from: compare[0].slice(0, 8),
                      to: compare[1].slice(0, 8),
                    }) : '',
                    operation !== undefined ? ` · ${t('operation', { name: operationLabel(operation, t) })}` : ''),
                  selectedRefFilters.length > 0 ? h('button', {
                    type: 'button',
                    className: 'gg-tool',
                    onClick: () => setRefFilters([]),
                  }, t('allBranches')) : null,
                  compare.length > 0 ? h('button', {
                    type: 'button',
                    className: 'gg-tool',
                    onClick: () => setCompare([]),
                  }, t('clearCompare')) : null,
                  operation !== undefined ? h('button', {
                    type: 'button',
                    className: 'gg-tool danger',
                    disabled: busy,
                    onClick: () => confirmDialog(t('abort'), t('abortBody'), () => {
                      void runAction('abort', {}, 'aborted')
                    }, { danger: true, confirmLabel: t('abort') }),
                  }, t('abort')) : null) : null,
              h('div', { ref: listRef, className: 'gg-list', style: { '--gg-lane-width': `${laneWidth}px` } },
                h('div', { className: 'gg-list-head' },
                  h('span', { className: 'gg-col-graph' }, t('colGraph')),
                  h('span', { className: 'gg-col-description' }, t('colDescription')),
                  h('span', { className: 'gg-col-date' }, t('colDate')),
                  h('span', { className: 'gg-col-author' }, t('colAuthor')),
                  h('span', { className: 'gg-col-commit' }, t('colCommit'))),
                 detachedRows.map((item) => renderWorkingRow(item)),
                commitRows,
                graphData === null || graphData.commits.length === 0
                  ? (loading ? null : h('div', { className: 'gg-center' },
                    h('div', { className: 'gg-empty-icon' }, h(Icon, { name: 'git', size: 21 })),
                    h('strong', null, t('emptyRepo')),
                    h('span', null, t('emptyRepoHint'))))
                  : null,
                commitRows.length === 0 && search.trim() !== ''
                  ? h('div', { className: 'gg-center' }, h('strong', null, t('searchEmpty')))
                  : null,
                graphData?.hasMore && limit < 1500 ? h('div', { className: 'gg-load-more' },
                  h('button', {
                    type: 'button',
                    className: 'gg-tool',
                    disabled: graphLoading,
                    onClick: () => setLimit((value) => Math.min(1500, value + 400)),
                  }, t('loadMore'))) : null)),
          )

      const repoPath = status?.root ?? cwd

      return h('div', { className: 'gg-root' },
        h('div', {
          ref: backdropRef,
          className: 'gg-backdrop',
          onMouseDown: (event) => {
            if (event.target === event.currentTarget && !busy) onClose()
          },
        }, h('div', {
          ref: dialogRef,
          className: 'gg-dialog',
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': t('title'),
          'data-resizing': scmResizing ? 'true' : undefined,
          tabIndex: -1,
          onMouseDown: (event) => event.stopPropagation(),
        },
        h('div', { className: 'gg-header' },
          h('div', { className: 'gg-title-icon' }, h(Icon, { name: 'git', size: 15 })),
          h('div', { className: 'gg-title-block' },
            h('span', { className: 'gg-title' }, t('title')),
            h('div', { className: 'gg-repo-meta' },
              h('span', { className: 'gg-repo-path-wrap' },
                h('span', { className: 'gg-repo-path', title: repoPath }, repoPath),
                h('button', {
                  type: 'button',
                  className: 'gg-repo-copy',
                  title: t('copyPath'),
                  'aria-label': t('copyPath'),
                  onClick: (event) => {
                    event.stopPropagation()
                    void copyText(repoPath)
                  },
                }, h(Icon, { name: 'copy', size: 12 }))))),
          h('button', {
            type: 'button',
            className: 'gg-icon-button',
            title: t('close'),
            'aria-label': t('close'),
            disabled: busy,
            onClick: onClose,
          }, h(Icon, { name: 'close', size: 16 }))),
        settingsOpen ? h('div', { className: 'gg-settings-panel' },
          h('label', { className: 'gg-setting-row' },
            h('input', { type: 'checkbox', checked: settings.compact, onChange: (event) => setSetting('compact', event.target.checked) }),
            h('span', null, t('compact'))),
          h('label', { className: 'gg-setting-row' },
            h('input', { type: 'checkbox', checked: settings.relativeDates, onChange: (event) => setSetting('relativeDates', event.target.checked) }),
            h('span', null, t('relativeDates'))),
          h('label', { className: 'gg-setting-row' },
            h('input', { type: 'checkbox', checked: settings.autoRefresh, onChange: (event) => setSetting('autoRefresh', event.target.checked) }),
            h('span', null, t('autoRefresh'))),
          h('label', { className: 'gg-setting-row' },
            h('input', { type: 'checkbox', checked: settings.showGraph, onChange: (event) => setSetting('showGraph', event.target.checked) }),
            h('span', null, t('showGraph'))) ) : null,
        h('div', {
          className: 'gg-body',
          style: { '--gg-body-scm-width': `${displayScmWidth}px` },
        }, body)),
        menu === null ? null : h(Menu, {
          x: menu.x,
          y: menu.y,
          items: menu.items,
          onClose: () => setMenu(null),
        }),
        dialog === null ? null : dialog.kind === 'branch'
          ? h(PromptDialog, {
            title: dialog.renameFrom === undefined
              ? t(dialog.checkout === true ? dialog.checkoutTitleKey : dialog.titleKey)
              : dialog.title,
            label: dialog.label,
            placeholder: dialog.placeholder,
            initial: dialog.initial,
            confirmLabel: dialog.renameFrom !== undefined
              ? t('rename')
              : dialog.checkout === true ? t('createBranch') : t('create'),
            busy,
            onCancel: () => { if (!busy) setDialog(null) },
            onConfirm: handleBranchConfirm,
            key: `branch:${dialog.initial}:${dialog.startPoint}:${dialog.renameFrom ?? ''}`,
          }, dialog.renameFrom === undefined
            ? h('label', { className: 'gg-check-line' },
              h('input', {
                type: 'checkbox',
                checked: dialog.checkout === true,
                onChange: (event) => {
                  const checkout = event.target.checked
                  setDialog((current) => current === null || current.kind !== 'branch'
                    ? current
                    : { ...current, checkout })
                },
              }),
              h('span', null, t('checkoutAfterCreate')))
            : null)
          : dialog.kind === 'tag'
            ? h(TagDialog, {
              initialName: '',
              initialMessage: '',
              busy,
              onCancel: () => { if (!busy) setDialog(null) },
              onConfirm: handleTagConfirm,
              key: `tag:${dialog.startPoint}`,
            })
            : h(ConfirmDialog, {
              title: dialog.title,
              body: dialog.body,
              bodyClassName: dialog.bodyClassName,
              confirmLabel: dialog.confirmLabel,
              danger: dialog.danger,
              requireCheck: dialog.requireCheck,
              checkLabel: dialog.checkLabel,
              busy,
              onCancel: () => { if (!busy) setDialog(null) },
              onConfirm: dialog.onConfirm,
              key: `confirm:${dialog.title}:${dialog.body}`,
            }),
        worktreeSessionPicker === null ? null : h(WorktreeSessionsDialog, {
          key: `sessions:${worktreeSessionPicker.item?.path ?? ''}`,
          item: worktreeSessionPicker.item,
          sessions: worktreeSessionPicker.sessions,
          currentSessionId: sessionId,
          onClose: () => setWorktreeSessionPicker(null),
          onOpen: (targetSessionId) => {
            setWorktreeSessionPicker(null)
            onOpenConversation?.(targetSessionId)
          },
        }),
        analysisOpen ? h(AnalysisDialog, {
          loading: analysisLoading,
          error: analysisError,
          result: analysisResult,
          stale: analysisStale,
          target: analysisTarget,
          onClose: closeAnalysis,
          onRetry: () => { if (analysisTarget !== null) runAnalysis(analysisTarget) },
          onViewFile: (file) => {
            if (analysisTarget === null) return
            const key = analysisTarget.key
            closeAnalysis()
            selectWorktreeFile(key, file)
          },
        }) : null,
        h(ToastStack, { toasts, onDismiss: dismissToast }),
      ))
    }

    const CHANGED_EVENT = 'dsh-git-graph:changed'

    /**
     * Checkout identity for the session's live working directory, used by the
     * entry icon (worktree state) and the branch label.
     */
    function useCheckoutContext(props) {
      const [checkout, setCheckout] = useState(null)
      const cwd = props.useSessions((state) => (state?.byId?.[props.sessionId]?.cwd))
      // The header path above is the immutable original project directory.
      // Follow the durable workingDirectory projection for host moves, such
      // as entering a linked worktree, so the icon and label refresh without
      // waiting for an unrelated focus or session change.
      const liveCwd = props.useSessions((state) => {
        const value = state?.byId?.[props.sessionId]?.projectionValues?.workingDirectory
        return typeof value === 'string' && value !== '' ? value : null
      })
      const sessionId = props.sessionId
      const path = liveCwd ?? cwd
      useEffect(() => {
        if (typeof path !== 'string' || path === '') return
        let latest = 0
        const refresh = async () => {
          const request = ++latest
          const contextInfo = await call('sessionContext', { sessionId, path })
            .catch(() => call('context', { path }))
            .catch(() => call('overview', { path }).then((value) => ({
              branch: value?.branch || null,
              detached: value?.detached === true,
              isWorktree: false,
            })))
            .catch(() => null)
          if (request === latest) setCheckout({ sessionId, path, contextInfo })
        }
        void refresh()
        window.addEventListener(CHANGED_EVENT, refresh)
        window.addEventListener('focus', refresh)
        return () => {
          latest += 1
          window.removeEventListener(CHANGED_EVENT, refresh)
          window.removeEventListener('focus', refresh)
        }
      }, [path, sessionId])
      const current = checkout?.sessionId === sessionId && checkout?.path === path ? checkout : null
      return { contextInfo: current?.contextInfo, panelCwd: current?.contextInfo?.cwd ?? liveCwd ?? (current ? path : null), path }
    }

    /** Title-adjacent branch label, shown after the agent preset. */
    function BranchInfo(props) {
      const t = useLocale()
      const contextInfo = props.contextInfo
      const branchLabel = contextInfo?.detached
        ? t('detached')
        : contextInfo?.branch ?? null
      if (branchLabel === null) return null
      return h('span', { className: 'gg-entry-info' },
        branchLabel !== null ? h('span', { className: 'gg-entry-branch', title: branchLabel }, branchLabel) : null)
    }

    /**
     * Worktree mark of a Session that works in the worktree it started in.
     * The `sessionWorktree` projection is the Session's stored summary value,
     * so listed Sessions need no stream to show it. DSH 0.4 removed the
     * built-in row icon; this restores it in the trailing-icon seat.
     */
    function SessionWorktreeBadge(props) {
      const t = useLocale()
      const worktree = props.useSessions((state) =>
        state?.byId?.[props.sessionId]?.projectionValues?.sessionWorktree ?? null)
      if (worktree === null) return null
      const label = t('sessionWorktreeBadge', { branch: worktree.branch ?? '' })
      return h('span', {
        role: 'img',
        'aria-label': label,
        'data-session-worktree-badge': 'true',
        'data-worktree-branch': worktree.branch,
        style: {
          display: 'inline-flex',
          flex: 'none',
          alignItems: 'center',
          justifyContent: 'center',
          height: '20px',
          color: 'var(--dsw-alias-label-tertiary)',
        },
      }, h(BranchOutlineIcon, { size: 13 }))
    }

    /**
     * New/blank conversations have no Session header chrome (the actions seat
     * is hidden by hideChrome), so the entry lives at the conversation header's
     * leading edge — right of the left sidebar — until a real Session is open.
     */
    function LeadingEntry(props) {
      const main = props.useSessions((state) => {
        const rows = Object.values(state?.byId ?? {})
        const retained = rows.filter((row) => (row.retainedBy?.mainView ?? 0) > 0)
        if (retained.some((row) => row.blank !== true)) return 'session'
        return retained.length > 0 ? 'blank' : 'none'
      })
      const mainId = props.useSessions((state) => {
        const rows = Object.values(state?.byId ?? {})
        const retained = rows.filter((row) => (row.retainedBy?.mainView ?? 0) > 0)
        return (retained.find((row) => row.blank !== true) ?? retained[0])?.id
      })
      // An open, non-blank Session shows the entry next to the agent preset.
      if (main === 'session') return null
      return h(Launcher, { ...props, slot: 'leading', sessionId: mainId })
    }

    function Launcher(props) {
      const t = useLocale()
      const [open, setOpen] = useState(false)
      const [copied, setCopied] = useState(false)
      const sessionId = props.sessionId
      const { contextInfo, panelCwd, path } = useCheckoutContext(props)
      const hasCwd = typeof path === 'string' && path !== ''
      const isWorktree = contextInfo?.isWorktree === true
      const worktreePath = isWorktree ? panelCwd ?? '' : ''
      const Portal = typeof props.useDocumentPortal === 'function' ? props.useDocumentPortal() : null
      const close = useCallback(() => setOpen(false), [])
      const buttonRef = useRef(null)
      const wasOpen = useRef(false)

      const copyPath = useCallback(async (event) => {
        event.preventDefault()
        event.stopPropagation()
        if (worktreePath === '') return
        try {
          await navigator.clipboard.writeText(worktreePath)
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1500)
        } catch {
          // Clipboard access can be denied; the path remains selectable in the popover.
        }
      }, [worktreePath])

      useEffect(() => {
        setOpen(false)
      }, [sessionId])

      useEffect(() => {
        if (open) {
          wasOpen.current = true
        } else if (wasOpen.current) {
          wasOpen.current = false
          buttonRef.current?.focus()
        }
      }, [open])

      const onChanged = useCallback(() => {
        window.dispatchEvent(new Event(CHANGED_EVENT))
      }, [])

      const openConversation = useCallback((targetSessionId) => {
        if (typeof targetSessionId !== 'string' || targetSessionId === '') return
        const service = uiWorkspaceService
        if (service === null || typeof service.openSession !== 'function') return
        setOpen(false)
        try {
          service.openSession(targetSessionId)
        } catch (error) {
          // A removed or refused Session must not leave the graph hidden; restore it.
          setOpen(true)
          console.warn('[dsh-git-graph] could not open the bound conversation', error)
        }
      }, [])

      const graph = open && panelCwd
        ? h(GraphApp, {
          key: `${sessionId}:${panelCwd}`,
          cwd: panelCwd,
          sessionId,
          onClose: close,
          onChanged,
          onOpenConversation: openConversation,
        })
        : null
      const panel = graph !== null && typeof Portal === 'function' ? h(Portal, null, graph) : graph

      // The session header chrome is hidden for blank conversations; the
      // leading entry covers that state instead.
      if (props.slot === 'header' && !hasCwd) return null

      return h(Fragment, null,
        h('style', null, CSS),
        h('button', {
          ref: buttonRef,
          type: 'button',
          className: 'gg-entry gg-icon-button',
          'data-git-graph-entry': 'true',
          'data-worktree': isWorktree ? 'true' : undefined,
          'data-active': open ? 'true' : undefined,
          'aria-expanded': open,
          'aria-haspopup': 'dialog',
          title: hasCwd ? t('openHint') : t('noWorkspace'),
          'aria-label': t('openHint'),
          disabled: !hasCwd,
          onClick: () => setOpen((value) => !value),
        },
        h('span', { className: 'gg-entry-icon', title: isWorktree ? t('worktree') : undefined },
          isWorktree ? h(WorktreeIcon, { size: 17 }) : h(Icon, { name: 'git', size: 17 }),
          isWorktree ? h('span', { className: 'gg-worktree-popover' },
            h('div', { className: 'gg-worktree-popover-label' }, t('worktreePath')),
            h('div', { className: 'gg-worktree-popover-row' },
              h('span', { className: 'gg-worktree-path', title: worktreePath }, worktreePath),
              h('span', {
                role: 'button', tabIndex: 0, className: 'gg-worktree-copy', onClick: copyPath,
                onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') copyPath(event) },
                'aria-label': t('copyPath'), title: t('copyPath'),
              }, copied ? t('copied') : t('copyPath')))) : null),
        h(BranchInfo, { contextInfo })),
        panel,
      )
    }

    return {
      inject: ['slots', 'locale', 'uiWorkspace', 'workspaces'],
      apply(ctx) {
        localeService = ctx.locale
        uiWorkspaceService = ctx.uiWorkspace
        workspacesService = ctx.workspaces
        // Title-adjacent entry after the agent preset ("标准模式"): Git icon
        // first, then the branch / worktree label.
        ctx.slots.inject('conversation.session.header.actions', () => ctx.slots.register({
          name: 'conversation.session.header.actions',
          id: 'dsh-git-graph',
          order: -5,
        }, (props) => h(Launcher, { ...props, slot: 'header' })))
        // New/blank conversations hide the Session header chrome entirely
        // (hideChrome), so the same entry is mounted at the conversation
        // header's leading edge — top-left of the conversation area.
        ctx.slots.inject('conversation.header.leading', () => ctx.slots.register({
          name: 'conversation.header.leading',
        }, LeadingEntry))
        // DSH 0.4 dropped the worktree icon from Session rows. Read the
        // stored `sessionWorktree` summary projection and put the worktree
        // glyph back after the row's time label while the Session still
        // works in the worktree it started in.
        ctx.slots.inject('sidebar.session.row.trailing', () => ctx.slots.register({
          name: 'sidebar.session.row.trailing',
          id: 'dsh-git-graph.worktree',
          order: 0,
        }, SessionWorktreeBadge))
      },
    }
  },
})
