import { describe, it, expect } from 'vitest';
import { get_issue_uid, formate_datetime, removeTime } from '../utils';

describe('Data Formatting Utilities', () => {

    describe('get_issue_uid', () => {
        it('adds hyphens every 3 characters', () => {
            expect(get_issue_uid('ABCDEFGHI')).toBe('ABC-DEF-GHI');
            expect(get_issue_uid('123456')).toBe('123-456');
        });

        it('handles strings not divisible by 3', () => {
            expect(get_issue_uid('12345')).toBe('123-45');
        });

        it('returns an empty string for non-string inputs', () => {
            expect(get_issue_uid(null)).toBe('');
            expect(get_issue_uid(undefined)).toBe('');
            expect(get_issue_uid(123456)).toBe('');
        });
    });

    describe('formate_datetime (Day.js)', () => {
        it('formats a date string to API-ready ISO-like format', () => {
            const input = '2026-03-27 14:30:00';
            // Expected: YYYY-MM-DDTHH:mm:ss
            expect(formate_datetime(input)).toBe('2026-03-27T14:30:00');
        });

        it('returns the original value if the date is invalid', () => {
            const invalid = 'not-a-date';
            expect(formate_datetime(invalid)).toBe('not-a-date');
        });
    });

    describe('removeTime', () => {
        it('extracts only the date portion from a date-time string', () => {
            expect(removeTime('2026-03-27T14:30:00')).toBe('2026-03-27');
        });

        it('returns an empty string if input is null', () => {
            expect(removeTime(null)).toBe('');
        });
    });
});