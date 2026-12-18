const allQuestions = Array.from({ length: 6 }, (_, i) => window[`allQuestions${i + 1}`] || [])
                        .flat();
