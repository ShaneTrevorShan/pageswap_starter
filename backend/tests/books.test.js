import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSalePrice,
  validateBook,
  sortNewestFirst,
} from '../src/utils/books.js';

test('calculateSalePrice: RM 100 with 20% off is RM 80', () => {
  assert.equal(calculateSalePrice(100, 20), 80);
});

test('calculateSalePrice: RM 30 with 10% off is RM 27', () => {
  assert.equal(calculateSalePrice(30, 10), 27);
});

test('calculateSalePrice: 0% off keeps the full price', () => {
  assert.equal(calculateSalePrice(25, 0), 25);
});

test('validateBook: accepts a good listing', () => {
  const book = { title: 'Dune', author: 'Frank Herbert', price: 25, discountPercent: 0 };
  assert.equal(validateBook(book), null);
});

test('validateBook: rejects a title that is too short', () => {
  const book = { title: 'A', author: 'Frank Herbert', price: 25, discountPercent: 0 };
  assert.equal(validateBook(book), 'Title must be at least 3 characters');
});

test('sortNewestFirst: newest book comes first', () => {
  const books = [
    { id: 1, createdAt: '2026-12-01T00:00:00Z' },
    { id: 2, createdAt: '2026-12-05T00:00:00Z' },
  ];
  assert.equal(sortNewestFirst(books)[0].id, 2);
});
