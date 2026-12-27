import assert from "node:assert";
import path from "node:path";
import Runner from "../package/runners/Runner.js";

const runner = new Runner("test/samples/coco");
try {
	await runner.build();
	const encoded = runner.outputCode.split("base64,").pop();
	const map = JSON.parse(Buffer.from(encoded, "base64").toString());
	assert.strictEqual(
		path.normalize(map.sourceRoot + map.sources[0]),
		path.resolve("test/samples/coco.ts"),
	);
} finally {
	await runner.buildContext?.dispose();
}
