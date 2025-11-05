import React from 'react';
import { render } from '@testing-library/react-native';
import { ErrorText } from '../../components/common/ErrorText';

describe('ErrorText Component', () => {
  it('should render error message when visible', () => {
    const { getByText } = render(<ErrorText message="This is an error" visible={true} />);
    expect(getByText('This is an error')).toBeTruthy();
  });

  it('should not render error message when not visible', () => {
    const { queryByText } = render(<ErrorText message="This is an error" visible={false} />);
    expect(queryByText('This is an error')).toBeNull();
  });

  it('should have accessibility role alert', () => {
    const { getByRole } = render(<ErrorText message="This is an error" visible={true} />);
    expect(getByRole('alert')).toBeTruthy();
  });

  it('should have testID for testing', () => {
    const { getByTestId } = render(<ErrorText message="This is an error" visible={true} />);
    expect(getByTestId('error-text')).toBeTruthy();
  });
});
