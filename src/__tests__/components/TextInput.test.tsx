import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { TextInput } from '../../components/common/TextInput';

describe('TextInput Component', () => {
  it('should render with label', () => {
    const { getByText } = render(
      <TextInput
        label="Email Address"
        value=""
        onChangeText={() => {}}
        placeholder="Enter email"
      />,
    );
    expect(getByText('Email Address')).toBeTruthy();
  });

  it('should render with placeholder', () => {
    const { getByPlaceholderText } = render(
      <TextInput label="Email" value="" onChangeText={() => {}} placeholder="Enter email" />,
    );
    expect(getByPlaceholderText('Enter email')).toBeTruthy();
  });

  it('should call onChangeText when text changes', () => {
    const onChangeTextMock = jest.fn();
    const { getByPlaceholderText } = render(
      <TextInput
        label="Email"
        value=""
        onChangeText={onChangeTextMock}
        placeholder="Enter email"
      />,
    );

    fireEvent.changeText(getByPlaceholderText('Enter email'), 'test@example.com');
    expect(onChangeTextMock).toHaveBeenCalledWith('test@example.com');
  });

  it('should display error message when error prop is provided', () => {
    const { getByText } = render(
      <TextInput
        label="Email"
        value=""
        onChangeText={() => {}}
        placeholder="Enter email"
        error="Invalid email address"
      />,
    );
    expect(getByText('Invalid email address')).toBeTruthy();
  });

  it('should not display error message when no error', () => {
    const { queryByTestId } = render(
      <TextInput label="Email" value="" onChangeText={() => {}} placeholder="Enter email" />,
    );
    expect(queryByTestId('error-text')).toBeNull();
  });

  it('should have accessibility label', () => {
    const { getByLabelText } = render(
      <TextInput
        label="Email Address"
        value=""
        onChangeText={() => {}}
        placeholder="Enter email"
      />,
    );
    expect(getByLabelText('Email Address')).toBeTruthy();
  });

  it('should render as secure text entry when secureTextEntry is true', () => {
    const { getByPlaceholderText } = render(
      <TextInput
        label="Password"
        value=""
        onChangeText={() => {}}
        placeholder="Enter password"
        secureTextEntry={true}
      />,
    );
    const input = getByPlaceholderText('Enter password');
    expect(input.props.secureTextEntry).toBe(true);
  });
});
