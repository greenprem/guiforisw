import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const SerialContext = createContext();

export const useSerial = () => {
    const context = useContext(SerialContext);
    if (!context) {
        throw new Error('useSerial must be used within a SerialProvider');
    }
    return context;
};

export const SerialProvider = ({ children }) => {
    const [port, setPort] = useState(null);
    const [isConnected, setIsConnected] = useState(false);
    const [reader, setReader] = useState(null);
    const [receivedData, setReceivedData] = useState('');
    const [error, setError] = useState(null);

    const connect = async () => {
        try {
            if (!navigator.serial) {
                throw new Error('Web Serial API not supported in this browser.');
            }

            const selectedPort = await navigator.serial.requestPort();
            await selectedPort.open({ baudRate: 9600 }); // Default baudrate, can be made configurable

            setPort(selectedPort);
            setIsConnected(true);
            setError(null);

            startReading(selectedPort);
        } catch (err) {
            console.error('Failed to connect:', err);
            setError(err.message || 'Connection failed');
        }
    };

    const disconnect = async () => {
        if (reader) {
            await reader.cancel();
        }
        if (port) {
            await port.close();
        }
        setPort(null);
        setIsConnected(false);
        setReader(null);
    };

    const startReading = async (currentPort) => {
        while (currentPort.readable) {
            const textDecoder = new TextDecoderStream();
            const writableStreamClosed = textDecoder.readable.pipeTo(new WritableStream());
            const currentReader = textDecoder.readable.getReader();
            setReader(currentReader);

            try {
                while (true) {
                    const { value, done } = await currentReader.read();
                    if (done) {
                        // |reader| has been canceled.
                        break;
                    }
                    if (value) {
                        // Append new data. In a real app you might parse lines/packets here.
                        // For now we just broadcast raw text chunks.
                        // You might want to use a callback or event emitter for high frequency data
                        // to avoid re-rendering entire context too often.
                        console.log('Received:', value);
                        // setReceivedData(prev => prev + value); // Be careful with this causing re-renders
                    }
                }
            } catch (error) {
                console.error('Read error:', error);
                setError('Read error occurred');
            } finally {
                currentReader.releaseLock();
            }
        }
    };

    return (
        <SerialContext.Provider value={{ isConnected, connect, disconnect, error, receivedData }}>
            {children}
        </SerialContext.Provider>
    );
};
