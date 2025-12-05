'use client';

import { useState, useEffect } from 'react';
import { Card } from 'components/card';

export default function Page() {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const storedTodos = localStorage.getItem('todos');
        if (storedTodos) {
            try {
                setTodos(JSON.parse(storedTodos));
            } catch (e) {
                console.error("Failed to parse todos", e);
            }
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('todos', JSON.stringify(todos));
        }
    }, [todos, isLoaded]);

    const addTodo = async (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const tempId = Date.now();
        const newTodo = {
            id: tempId,
            text: inputValue,
            completed: false,
            victorianText: 'Transcribing...'
        };
        
        setTodos(prev => [...prev, newTodo]);
        setInputValue('');

        try {
            const response = await fetch('/api/transcribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: newTodo.text }),
            });
            
            if (response.ok) {
                const data = await response.json();
                setTodos(prev => prev.map(t => 
                    t.id === tempId ? { ...t, victorianText: data.text } : t
                ));
            } else {
                let errorMsg = 'Could not transcribe.';
                try {
                    const errorData = await response.json();
                    if (errorData.error) errorMsg = errorData.error;
                } catch (e) {
                    console.error('Failed to parse error response', e);
                }

                setTodos(prev => prev.map(t => 
                    t.id === tempId ? { ...t, victorianText: errorMsg } : t
                ));
            }
        } catch (error) {
            console.error(error);
            setTodos(prev => prev.map(t => 
                t.id === tempId ? { ...t, victorianText: 'Error transcribing.' } : t
            ));
        }
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const clearTodos = () => {
        setTodos([]);
    };

    return (
        <div className="flex flex-col gap-8">
            <section className="flex flex-col gap-4 text-center">
                <h1 className="text-4xl font-bold">The Collector's Ledger</h1>
                <p className="text-lg italic font-serif" style={{ color: 'var(--color-secondary)' }}>
                    A Victorian era themed to-do list tool
                </p>
            </section>

            <Card title="Record Your Pursuits">
                <form onSubmit={addTodo} className="flex gap-3 mb-6">
                    <input
                        type="text"
                        className="input grow"
                        placeholder="Note a new endeavour..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                    />
                    <button type="submit" className="btn">Record</button>
                    <button
                        type="button"
                        onClick={clearTodos}
                        className="btn"
                        disabled={todos.length === 0}
                    >
                        Clear All
                    </button>
                </form>

                {!isLoaded ? (
                    <div className="py-4 text-center italic" style={{ color: 'var(--color-secondary)' }}>
                        Consulting the archives...
                    </div>
                ) : (
                    <ul className="flex flex-col gap-3 victorian-list">
                        {todos.map(todo => (
                            <li key={todo.id} className="flex items-center gap-3 p-3 rounded transition-colors" style={{ background: 'color-mix(in oklab, var(--color-cream) 50%, transparent)' }}>
                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => toggleTodo(todo.id)}
                                    className="victorian-checkbox"
                                />
                                <span className={`grow text-lg break-all font-serif ${todo.completed ? 'line-through opacity-50' : ''}`}>
                                    {todo.text}
                                </span>
                                <button
                                    onClick={() => deleteTodo(todo.id)}
                                    className="opacity-50 hover:opacity-100 transition-opacity px-2 cursor-pointer text-lg"
                                    style={{ color: 'var(--color-burgundy)' }}
                                    aria-label="Remove from ledger"
                                >
                                    ✕
                                </button>
                            </li>
                        ))}
                        {todos.length === 0 && (
                            <li className="text-center italic py-6 font-serif" style={{ color: 'var(--color-secondary)' }}>
                                Your ledger awaits its first entry, dear patron.
                            </li>
                        )}
                    </ul>
                )}
            </Card>

            <Card title="Transcribed in Elegant Prose">
                {!isLoaded ? (
                    <div className="py-4 text-center italic" style={{ color: 'var(--color-secondary)' }}>
                        Consulting the archives...
                    </div>
                ) : (
                    <ul className="flex flex-col gap-3">
                        {todos.map(todo => (
                            <li key={todo.id} className="flex items-center gap-3 p-3 rounded transition-colors border-b" style={{ borderColor: 'color-mix(in oklab, var(--color-accent) 30%, transparent)' }}>
                                <span className={`grow text-lg italic font-serif ${todo.completed ? 'line-through opacity-50' : ''}`} style={{ fontFamily: 'var(--font-display)' }}>
                                    {todo.victorianText || 'The scribe is composing...'}
                                </span>
                            </li>
                        ))}
                         {todos.length === 0 && (
                            <li className="text-center italic py-6 font-serif" style={{ color: 'var(--color-secondary)', fontFamily: 'var(--font-display)' }}>
                                No entries have been recorded in this distinguished ledger.
                            </li>
                        )}
                    </ul>
                )}
            </Card>
        </div>
    );
}
