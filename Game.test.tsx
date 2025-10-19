import { getHealthBarColor } from './Game';

describe('getHealthBarColor', () => {
    it('should return green when health is above 50', () => {
        expect(getHealthBarColor(75)).toBe('#4caf50');
    });

    it('should return yellow when health is between 26 and 50', () => {
        expect(getHealthBarColor(40)).toBe('#ff9800');
    });

    it('should return red when health is 25 or below', () => {
        expect(getHealthBarColor(20)).toBe('#ff6b6b');
    });
});
