/**
 * 提交路径集合的纯函数（无 Obsidian 依赖，便于测试）
 */

/**
 * 重命名后本次提交的路径集合（fail-closed 的反向：只提交确认可提交的路径）
 *
 * 旧路径必须**已确认被 svn 标记删除**（`svn delete` 成功）才随本次提交；
 * 新增需求场景的旧路径是 Templater 临时文件（从未 `svn add`），`svn delete` 必然失败——
 * 此时若仍把旧路径塞进 commit，svn 会整单报 E200009 "is not under version control"，
 * 连同一个事务里的新文件也提交不上去（2026-12-10 实际发生，2026-11-26 同因复发）。
 *
 * @param newPath 重命名后的新路径（始终提交，autoAdd 负责首次纳入版本控制）
 * @param oldPath 重命名前的旧路径
 * @param renamed 本次是否发生过重命名
 * @param oldPathDeleted 旧路径是否已成功 `svn delete`（即确认它此前已纳入版本控制）
 */
export function resolveCommitPaths(
  newPath: string,
  oldPath: string,
  renamed: boolean,
  oldPathDeleted: boolean
): string[] {
  return renamed && oldPathDeleted ? [newPath, oldPath] : [newPath];
}
