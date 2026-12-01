import {describe, it, expect} from "vitest";
import {add} from "../src/example.js";

describe("add numbers", () => {
    it("add two positive numbers together", () => {
        expect(add(5, 5)).toBe(10);
    })

    it("add two negative numbers together", () => {
        expect(add(-5, -5)).toBe(-10);
    })
})
