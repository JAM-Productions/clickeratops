import { describe, it, expect, vi, beforeEach } from 'vitest';
import { gameReducer, INITIAL_STATE } from './GameContext';
import type { GameState } from '../types/game';

describe('gameReducer', () => {
    beforeEach(() => {
        vi.spyOn(Math, 'random').mockReturnValue(0.5); // Default: no gem
    });

    it('should handle CLICK action', () => {
        const state = gameReducer(INITIAL_STATE, { type: 'CLICK' });
        expect(state.points).toBe(INITIAL_STATE.points + INITIAL_STATE.clickPower);
        expect(state.totalClicks).toBe(INITIAL_STATE.totalClicks + 1);
        expect(state.gems).toBe(INITIAL_STATE.gems);
    });

    it('should award gem on CLICK if random is low', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.005);
        const state = gameReducer(INITIAL_STATE, { type: 'CLICK' });
        expect(state.gems).toBe(INITIAL_STATE.gems + 1);
    });

    it('should handle TICK action', () => {
        const stateWithAutoPower: GameState = {
            ...INITIAL_STATE,
            autoClickPower: 10,
        };
        const delta = 0.5;
        const state = gameReducer(stateWithAutoPower, { type: 'TICK', payload: delta });
        expect(state.points).toBe(stateWithAutoPower.points + stateWithAutoPower.autoClickPower * delta);
    });

    it('should handle BUY_UPGRADE action', () => {
        const upgradeId = INITIAL_STATE.upgrades[0].id;
        const upgradeCost = INITIAL_STATE.upgrades[0].cost;

        // Give enough points to buy
        const stateWithPoints = { ...INITIAL_STATE, points: upgradeCost };

        const state = gameReducer(stateWithPoints, { type: 'BUY_UPGRADE', payload: upgradeId });

        expect(state.points).toBe(0);
        expect(state.upgrades[0].owned).toBe(1);

        if (INITIAL_STATE.upgrades[0].type === 'click') {
            expect(state.clickPower).toBe(INITIAL_STATE.clickPower + INITIAL_STATE.upgrades[0].effect);
        } else {
            expect(state.autoClickPower).toBe(INITIAL_STATE.autoClickPower + INITIAL_STATE.upgrades[0].effect);
        }
    });

    it('should not buy upgrade if insufficient points', () => {
        const upgradeId = INITIAL_STATE.upgrades[0].id;
        const state = gameReducer(INITIAL_STATE, { type: 'BUY_UPGRADE', payload: upgradeId });
        expect(state).toEqual(INITIAL_STATE);
    });

    it('should handle RESET_GAME action', () => {
        const modifiedState = { ...INITIAL_STATE, points: 1000 };
        const state = gameReducer(modifiedState, { type: 'RESET_GAME' });
        expect(state).toEqual(INITIAL_STATE);
    });
});
