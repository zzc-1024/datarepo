<script setup lang="ts">
import { RepoDialog } from '@repo/components';

defineOptions({ name: 'RepoDialogBasicExample' });
</script>

<template>
  <div class="dialog-stage">
    <div class="stage-copy">
      <span class="stage-kicker">Workspace</span>
      <h4>邀请团队成员协作</h4>
      <p>打开对话框后，可通过 Esc、遮罩或关闭按钮关闭。</p>
    </div>

    <RepoDialog title="邀请团队成员" description="邀请发送后，成员将通过邮件加入当前工作区。">
      <template #trigger>
        <button class="button button--primary" type="button">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 4v12M4 10h12" />
          </svg>
          邀请成员
        </button>
      </template>

      <template #icon>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path
            d="M8.5 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 16c.5-2.8 2.3-4.2 5.5-4.2 1.7 0 3 .4 4 1.2M15.5 8v5M13 10.5h5"
          />
        </svg>
      </template>

      <div class="invite-form">
        <label class="field-label" for="invite-email">成员邮箱</label>
        <input id="invite-email" class="field-input" type="email" value="member@example.com" />
        <p class="field-hint">可输入企业邮箱或常用协作邮箱。</p>

        <label class="field-label field-label--role" for="invite-role">工作区角色</label>
        <select id="invite-role" class="field-input">
          <option>编辑者</option>
          <option>浏览者</option>
          <option>管理员</option>
        </select>
      </div>

      <template #footer="{ close }">
        <button class="button button--secondary" type="button" @click="close">取消</button>
        <button class="button button--primary" type="button" @click="close">发送邀请</button>
      </template>
    </RepoDialog>
  </div>
</template>

<style scoped>
.dialog-stage {
  display: flex;
  min-height: 250px;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: 36px 40px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background:
    linear-gradient(135deg, var(--color-primary-soft), var(--color-surface)),
    var(--color-surface-muted);
}

.stage-copy {
  max-width: 390px;
}

.stage-kicker {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.stage-copy h4 {
  margin: 10px 0 8px;
  color: var(--color-text-primary);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.stage-copy p {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.7;
}

.button {
  display: inline-flex;
  min-height: 36px;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 8px 13px;
  border: 1px solid transparent;
  border-radius: 5px;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition:
    border-color 120ms ease,
    background-color 120ms ease,
    color 120ms ease,
    box-shadow 120ms ease;
}

.button svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 1.6;
}

.button:focus-visible,
.field-input:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.button--primary {
  border-color: var(--color-primary-hover);
  background: var(--color-primary-hover);
  color: var(--color-on-primary);
}

.button--primary:hover {
  border-color: var(--color-primary-hover);
  background: var(--color-primary-hover);
}

.button--secondary {
  border-color: var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-text-secondary);
}

.button--secondary:hover {
  border-color: var(--color-border-strong);
  background: var(--color-surface-muted);
  color: var(--color-text-primary);
}

.invite-form {
  display: grid;
}

.field-label {
  margin-bottom: 7px;
  color: var(--color-text-primary);
  font-size: 13px;
  font-weight: 500;
}

.field-label--role {
  margin-top: 18px;
}

.field-input {
  width: 100%;
  min-height: 38px;
  padding: 8px 10px;
  border: 1px solid var(--color-border-strong);
  border-radius: 5px;
  outline: 0;
  background: var(--color-surface);
  color: var(--color-text-primary);
  font-size: 13px;
  transition:
    border-color 120ms ease,
    box-shadow 120ms ease;
}

.field-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-border);
}

.field-hint {
  margin: 6px 0 0;
  color: var(--color-text-muted);
  font-size: 12px;
}

@media (max-width: 640px) {
  .dialog-stage {
    min-height: 280px;
    align-items: flex-start;
    flex-direction: column;
    padding: 28px 24px;
  }
}
</style>
