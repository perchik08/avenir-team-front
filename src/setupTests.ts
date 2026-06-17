// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import React from 'react';
import '@testing-library/jest-dom';

jest.mock(
  '@yandex/smart-captcha',
  () => ({
    SmartCaptcha: ({ onSuccess }: { onSuccess?: (token: string) => void }) =>
      React.createElement(
        'button',
        {
          type: 'button',
          'data-testid': 'smart-captcha-mock',
          onClick: () => onSuccess?.('mock-smart-captcha-token'),
        },
        'Mock SmartCaptcha'
      ),
  }),
  { virtual: true }
);
