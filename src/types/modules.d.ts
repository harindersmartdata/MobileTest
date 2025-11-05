declare module 'react-native-bcrypt' {
  interface Bcrypt {
    hash(
      data: string,
      saltRounds: number,
      callback: (err: Error | undefined, hash: string) => void,
    ): void;
    compare(
      data: string,
      encrypted: string,
      callback: (err: Error | undefined, same: boolean) => void,
    ): void;
    setRandomFallback(randomFn: (len: number) => Uint8Array): void;
  }

  const bcrypt: Bcrypt;
  export default bcrypt;
}

declare module 'isaac' {
  export function random(): number;
}
