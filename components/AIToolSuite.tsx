'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  buildBreedAdvice,
  buildGiftRecommendations,
  buildNutritionPlan,
  triageSymptoms,
  type LifeStage,
  type PetSpecies,
  type WellnessGoal
} from '@/lib/ai-tools';

export function AIToolSuite() {
  const [species, setSpecies] = useState<PetSpecies>('Dog');
  const [stage, setStage] = useState<LifeStage>('Adult');
  const [weight, setWeight] = useState(42);
  const [goal, setGoal] = useState<WellnessGoal>('Skin & coat');
  const [sensitivities, setSensitivities] = useState('');

  const [breed, setBreed] = useState('Golden Retriever');
  const [lifestyle, setLifestyle] = useState<'Apartment' | 'Suburban' | 'Active trail' | 'Senior/low impact'>('Suburban');

  const [symptoms, setSymptoms] = useState('mild itching after a food change');

  const [recipient, setRecipient] = useState<'Dog parent' | 'Cat parent' | 'New puppy/kitten' | 'Senior pet family'>('Senior pet family');
  const [budget, setBudget] = useState(60);
  const [style, setStyle] = useState<'Practical' | 'Luxury' | 'Eco-friendly' | 'Wellness'>('Wellness');

  const nutrition = useMemo(() => buildNutritionPlan({ species, stage, weight, goal, sensitivities }), [species, stage, weight, goal, sensitivities]);
  const breedAdvice = useMemo(() => buildBreedAdvice({ breed, species, lifestyle }), [breed, species, lifestyle]);
  const symptomResult = useMemo(() => triageSymptoms(symptoms), [symptoms]);
  const gifts = useMemo(() => buildGiftRecommendations({ recipient, budget, style }), [recipient, budget, style]);

  return (
    <div className="ai-tool-suite">
      <section className="section-card ai-tool-card" aria-labelledby="nutrition-assistant-heading">
        <div>
          <p className="eyebrow">AI Pet Nutrition Assistant</p>
          <h2 id="nutrition-assistant-heading">Build a responsible starter plan.</h2>
          <p>General nutrition guidance with product matches and transition guardrails. Medical diets require your veterinarian.</p>
        </div>
        <div className="ai-tool-controls">
          <label>Pet<select value={species} onChange={(event) => setSpecies(event.target.value as PetSpecies)}><option>Dog</option><option>Cat</option></select></label>
          <label>Life stage<select value={stage} onChange={(event) => setStage(event.target.value as LifeStage)}><option>Puppy/Kitten</option><option>Adult</option><option>Senior</option></select></label>
          <label>Weight<input type="number" min="1" value={weight} onChange={(event) => setWeight(Number(event.target.value))} /></label>
          <label>Goal<select value={goal} onChange={(event) => setGoal(event.target.value as WellnessGoal)}><option>Digestion</option><option>Skin & coat</option><option>Mobility</option><option>Dental</option><option>Calm</option><option>Hydration</option></select></label>
          <label className="wide-field">Sensitivities<input value={sensitivities} onChange={(event) => setSensitivities(event.target.value)} placeholder="Chicken, grains, fish, sensitive stomach..." /></label>
        </div>
        <div className="ai-tool-result">
          <h3>{nutrition.summary}</h3>
          <p>{nutrition.caloriesNote}</p>
          <p>{nutrition.sensitivitiesNote}</p>
          <ul className="check-list">{nutrition.routine.map((item) => <li key={item}>{item}</li>)}</ul>
          <div className="recommendation-row">
            {nutrition.recommendations.map((item) => <Link key={item.slug} href={item.url}><strong>{item.name}</strong><span>{item.reason}</span></Link>)}
          </div>
        </div>
      </section>

      <section className="section-card ai-tool-card" aria-labelledby="breed-advisor-heading">
        <div>
          <p className="eyebrow">AI Breed Advisor</p>
          <h2 id="breed-advisor-heading">Plan by breed patterns — not stereotypes.</h2>
          <p>Breed guidance stays conservative and emphasizes individual health, training, lifestyle, and veterinary prevention.</p>
        </div>
        <div className="ai-tool-controls compact-controls">
          <label>Breed or mix<input value={breed} onChange={(event) => setBreed(event.target.value)} /></label>
          <label>Lifestyle<select value={lifestyle} onChange={(event) => setLifestyle(event.target.value as typeof lifestyle)}><option>Apartment</option><option>Suburban</option><option>Active trail</option><option>Senior/low impact</option></select></label>
        </div>
        <div className="ai-tool-result">
          <h3>{breedAdvice.title}</h3>
          <p>{breedAdvice.temperamentNote}</p>
          <div className="two-column-list">
            <div><strong>Care priorities</strong><ul>{breedAdvice.priorities.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><strong>Product focus</strong><ul>{breedAdvice.productFocus.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
          <p>{breedAdvice.recommendedCadence}</p>
        </div>
      </section>

      <section className={`section-card ai-tool-card symptom-card urgency-${symptomResult.urgency}`} aria-labelledby="symptom-checker-heading">
        <div>
          <p className="eyebrow">AI Symptom Checker Disclaimer</p>
          <h2 id="symptom-checker-heading">Triage language that knows when to stop.</h2>
          <p>This tool is intentionally conservative. It does not diagnose; it helps identify when veterinary care should take over.</p>
        </div>
        <label>Describe signs<textarea rows={4} value={symptoms} onChange={(event) => setSymptoms(event.target.value)} /></label>
        <div className="ai-tool-result">
          <span className="urgency-pill">{symptomResult.urgency}</span>
          <h3>{symptomResult.headline}</h3>
          <p>{symptomResult.rationale}</p>
          <ul className="check-list">{symptomResult.actions.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="section-card ai-tool-card" aria-labelledby="gift-finder-heading">
        <div>
          <p className="eyebrow">AI Gift Finder</p>
          <h2 id="gift-finder-heading">Thoughtful gifts without guesswork.</h2>
          <p>Gift recommendations account for pet type, life stage, budget, and exchange-friendly buying behavior.</p>
        </div>
        <div className="ai-tool-controls compact-controls">
          <label>Recipient<select value={recipient} onChange={(event) => setRecipient(event.target.value as typeof recipient)}><option>Dog parent</option><option>Cat parent</option><option>New puppy/kitten</option><option>Senior pet family</option></select></label>
          <label>Budget<input type="number" min="15" value={budget} onChange={(event) => setBudget(Number(event.target.value))} /></label>
          <label>Style<select value={style} onChange={(event) => setStyle(event.target.value as typeof style)}><option>Practical</option><option>Luxury</option><option>Eco-friendly</option><option>Wellness</option></select></label>
        </div>
        <div className="ai-tool-result">
          <h3>{gifts.theme}</h3>
          <p>{gifts.wrapNote}</p>
          <div className="recommendation-row">
            {gifts.recommendations.map((item) => <Link key={item.slug} href={item.url}><strong>{item.name}</strong><span>${item.price}</span></Link>)}
          </div>
        </div>
      </section>
    </div>
  );
}
