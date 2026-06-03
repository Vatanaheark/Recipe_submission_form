import { useState } from "react";
import "./RecipeSubmissionForm.css";

function RecipeSubmissionForm() {
  // -----------------------------
  // FORM STATE (all fields stored here)
  // -----------------------------
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    servings: "",
    difficulty: "",
    category: "",
    cuisine: "",
    imageUrl: "",
    ingredients: [{ name: "", quantity: "", unit: "" }],
  });

  // Error messages
  const [errors, setErrors] = useState({});

  // Show success card
  const [submittedRecipe, setSubmittedRecipe] = useState(null);

  // -----------------------------
  // VALIDATION (simple + beginner friendly)
  // -----------------------------
  const validate = () => {
    const newErrors = {};

    if (formData.title.trim().length < 3)
      newErrors.title = "Title must be at least 3 characters.";

    if (formData.description.trim().length < 10)
      newErrors.description = "Description must be at least 10 characters.";

    if (!formData.servings || formData.servings < 1 || formData.servings > 20)
      newErrors.servings = "Servings must be between 1 and 20.";

    if (!formData.difficulty)
      newErrors.difficulty = "Please select a difficulty.";

    if (!formData.category) newErrors.category = "Please select a category.";

    if (!formData.cuisine) newErrors.cuisine = "Please select a cuisine.";

    if (!formData.imageUrl.trim())
      newErrors.imageUrl = "Image URL is required.";

    // Ingredient validation
    formData.ingredients.forEach((ing, index) => {
      if (!ing.name.trim())
        newErrors[`name-${index}`] = "Ingredient name required.";

      if (!ing.quantity) newErrors[`quantity-${index}`] = "Quantity required.";

      if (!ing.unit) newErrors[`unit-${index}`] = "Unit required.";
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // -----------------------------
  // HANDLERS
  // -----------------------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleIngredientChange = (index, field, value) => {
    const updated = [...formData.ingredients];
    updated[index][field] = value;
    setFormData({ ...formData, ingredients: updated });
  };

  const addIngredient = () => {
    setFormData({
      ...formData,
      ingredients: [
        ...formData.ingredients,
        { name: "", quantity: "", unit: "" },
      ],
    });
  };

  const removeIngredient = (index) => {
    if (formData.ingredients.length === 1) return;
    const updated = formData.ingredients.filter((_, i) => i !== index);
    setFormData({ ...formData, ingredients: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setSubmittedRecipe(formData);

    // Reset form
    setFormData({
      title: "",
      description: "",
      servings: "",
      difficulty: "",
      category: "",
      cuisine: "",
      imageUrl: "",
      ingredients: [{ name: "", quantity: "", unit: "" }],
    });

    setErrors({});
  };

  // -----------------------------
  // UI
  // -----------------------------
  return (
    <div className="form-container">
      <h1>Recipe Submission Form</h1>

      <form onSubmit={handleSubmit} className="recipe-form">
        {/* Title */}
        <label>Title *</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Recipe title"
        />
        {errors.title && <p className="error">{errors.title}</p>}

        {/* Description */}
        <label>Description *</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your recipe..."
        />
        {errors.description && <p className="error">{errors.description}</p>}

        {/* Servings */}
        <label>Servings *</label>
        <input
          type="number"
          name="servings"
          value={formData.servings}
          onChange={handleChange}
          min="1"
          max="20"
        />
        {errors.servings && <p className="error">{errors.servings}</p>}

        {/* Difficulty */}
        <label>Difficulty *</label>
        <select
          name="difficulty"
          value={formData.difficulty}
          onChange={handleChange}
        >
          <option value="">Select difficulty</option>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
        {errors.difficulty && <p className="error">{errors.difficulty}</p>}

        {/* Category */}
        <label>Category *</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="">Select category</option>
          <option>Appetizer</option>
          <option>Main Course</option>
          <option>Dessert</option>
          <option>Side Dish</option>
          <option>Beverage</option>
        </select>
        {errors.category && <p className="error">{errors.category}</p>}

        {/* Cuisine */}
        <label>Cuisine *</label>
        <select name="cuisine" value={formData.cuisine} onChange={handleChange}>
          <option value="">Select cuisine</option>
          <option>American</option>
          <option>Italian</option>
          <option>Mexican</option>
          <option>Asian</option>
          <option>Mediterranean</option>
          <option>Other</option>
        </select>
        {errors.cuisine && <p className="error">{errors.cuisine}</p>}

        {/* Image URL */}
        <label>Image URL *</label>
        <input
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
        />
        {errors.imageUrl && <p className="error">{errors.imageUrl}</p>}

        {/* Ingredients */}
        <h2>Ingredients</h2>

        {formData.ingredients.map((ing, index) => (
          <div key={index} className="ingredient-row">
            <input
              placeholder="Name"
              value={ing.name}
              onChange={(e) =>
                handleIngredientChange(index, "name", e.target.value)
              }
            />
            {errors[`name-${index}`] && (
              <p className="error">{errors[`name-${index}`]}</p>
            )}

            <input
              type="number"
              placeholder="Qty"
              value={ing.quantity}
              onChange={(e) =>
                handleIngredientChange(index, "quantity", e.target.value)
              }
            />
            {errors[`quantity-${index}`] && (
              <p className="error">{errors[`quantity-${index}`]}</p>
            )}

            <select
              value={ing.unit}
              onChange={(e) =>
                handleIngredientChange(index, "unit", e.target.value)
              }
            >
              <option value="">Unit</option>
              <option>cups</option>
              <option>tablespoons</option>
              <option>teaspoons</option>
              <option>grams</option>
              <option>ounces</option>
              <option>pieces</option>
            </select>
            {errors[`unit-${index}`] && (
              <p className="error">{errors[`unit-${index}`]}</p>
            )}

            <button type="button" onClick={() => removeIngredient(index)}>
              Remove
            </button>
          </div>
        ))}

        <button type="button" onClick={addIngredient} className="add-btn">
          + Add Ingredient
        </button>

        {/* Submit */}
        <button type="submit" className="submit-btn">
          Submit Recipe
        </button>
      </form>

      {/* Success Card */}
      {submittedRecipe && (
        <div className="recipe-card">
          <h2>Recipe Submitted!</h2>
          <img src={submittedRecipe.imageUrl} alt="" />
          <h3>{submittedRecipe.title}</h3>
          <p>{submittedRecipe.description}</p>

          <h4>Ingredients</h4>
          <ul>
            {submittedRecipe.ingredients.map((ing, i) => (
              <li key={i}>
                {ing.quantity} {ing.unit} {ing.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default RecipeSubmissionForm;
