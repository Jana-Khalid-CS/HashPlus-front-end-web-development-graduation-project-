import { useState, useEffect } from "react";

function ExercisesPage() {
    const [exercises, setExercises] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentExercise, setCurrentExercise] = useState({ 
        exerciseId: "", 
        name: "", 
        target: "", 
        equipment: "" 
    });

    // Fetch exercises from API on component mount
    useEffect(() => {
        fetch('https://www.exercisedb.dev/api/v1/exercises?limit=30')
            .then(res => res.json())
            .then(result => {
                if (result.data) {
                    const mappedData = result.data.map(ex => ({
                        exerciseId: ex.exerciseId,
                        name: ex.name,
                        target: ex.targetMuscles ? ex.targetMuscles[0] : "N/A",
                        equipment: ex.equipments ? ex.equipments[0] : "N/A"
                    }));
                    setExercises(mappedData);
                }
                setLoading(false);
            });
    }, []);

    // Handle form submission for both Adding and Editing exercises
    const handleSave = (e) => {
        e.preventDefault();
        if (editMode) {
            setExercises(exercises.map(ex => 
                ex.exerciseId === currentExercise.exerciseId ? currentExercise : ex
            ));
        } else {
            const newEx = { ...currentExercise, exerciseId: Math.random().toString(36).substr(2, 9) };
            setExercises([...exercises, newEx]);
        }
        setShowModal(false);
    };

    // Reset state and open modal for new exercise entry
    const openAddModal = () => {
        setEditMode(false);
        setCurrentExercise({ exerciseId: "", name: "", target: "", equipment: "" });
        setShowModal(true);
    };

    const openEditModal = (exercise) => {
        setEditMode(true);
        setCurrentExercise(exercise);
        setShowModal(true);
    };

    if (loading) return <div className="loading">Loading Exercises...</div>;

    return (
        <div className="exercises-page">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Exercises Management</h2>
                <button className="btn-add" style={{ width: 'auto', padding: '10px 25px' }} onClick={openAddModal}>
                    Add New Exercise +
                </button>
            </div>

            <table className="table">
                <thead>
                    <tr>
                        <th>Exercise Name</th>
                        <th>Target Muscle</th>
                        <th>Equipment</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {exercises.map((item) => (
                        <tr key={item.exerciseId}>
                            <td>{item.name}</td>
                            <td>{item.target}</td>
                            <td>{item.equipment}</td>
                            <td>
                               
                                <button className="btn-edit-link" onClick={() => openEditModal(item)}>Edit</button>
                                <button className="btn-delete-link" onClick={() => setExercises(exercises.filter(ex => ex.exerciseId !== item.exerciseId))}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>{editMode ? "Edit Exercise Details" : "Add New Exercise"}</h3>
                        <form onSubmit={handleSave}>
                            <div className="form-group">
                                <label>Exercise Name</label>
                                <input 
                                    type="text" 
                                    value={currentExercise.name} 
                                    onChange={(e) => setCurrentExercise({...currentExercise, name: e.target.value})} 
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label>Target Muscle</label>
                                <input 
                                    type="text" 
                                    value={currentExercise.target} 
                                    onChange={(e) => setCurrentExercise({...currentExercise, target: e.target.value})} 
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label>Equipment Needed</label>
                                <input 
                                    type="text" 
                                    value={currentExercise.equipment} 
                                    onChange={(e) => setCurrentExercise({...currentExercise, equipment: e.target.value})} 
                                    required 
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="submit" className="login-btn">Save Changes</button>
                                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ExercisesPage;