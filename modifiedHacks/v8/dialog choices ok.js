import bitsy from 'bitsy';

// dialog choices 默认用右方向键确认；这里改成 BTN_OK（Z/Enter），避免确认后残留的右方向输入让玩家多走一格。
bitsy.dialogChoices.handleInput = function (dialogBuffer) {
	if (!this.choicesActive) {
		return false;
	}
	const system = bitsy.bitsy;
	const length = Math.max(this.choices.length, 1);

	if (system.button(system.BTN_UP)) {
		this.choice = (this.choice - 1 + length) % length;
		return false;
	}
	if (system.button(system.BTN_DOWN)) {
		this.choice = (this.choice + 1) % length;
		return false;
	}
	if (system.button(system.BTN_OK)) {
		this.choices[this.choice]();
		this.choice = 0;
		this.choices = [];
		this.choicesActive = false;
		bitsy.isIgnoringInput = true;
		bitsy.curPlayerDirection = bitsy.Direction.None;
		return true;
	}
	return false;
};
