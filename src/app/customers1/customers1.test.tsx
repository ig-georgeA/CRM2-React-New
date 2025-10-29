import { expect, test, vi } from 'vitest';
import { render } from '@testing-library/react';
import Customers1 from './customers1';
import 'element-internals-polyfill';

// Mock API response
const mockResponse = {
  json: () => new Promise((resolve) => resolve({}))
};
global.fetch = vi.fn().mockResolvedValue(mockResponse);

test('renders Customers1 component', () => {
  const wrapper = render(<Customers1 />);
  expect(wrapper).toBeTruthy();
});