import { isBlockedNotificationResolvedAddress } from './_notification-webhook-ssrf';

const testCases = [
    { address: '127.0.0.1', expected: true },
    { address: '0177.0.0.1', expected: false }, // Octal for 127.0.0.1
    { address: '2130706433', expected: false }, // Decimal for 127.0.0.1
    { address: '0x7f.0.0.1', expected: false }, // Hex for 127.0.0.1
    { address: '10.0.0.1', expected: true },
    { address: '012.0.0.1', expected: false }, // Octal for 10.0.0.1
];

for (const { address, expected } of testCases) {
    const result = isBlockedNotificationResolvedAddress(address);
    console.log(`Address: ${address}, Expected: ${expected}, Result: ${result}`);
    if (result !== expected) {
        console.log(`FAILED for ${address}`);
    } else {
        console.log(`PASSED for ${address}`);
    }
}
