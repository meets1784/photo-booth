
import { StyleOption } from './types';

export const STYLE_OPTIONS: StyleOption[] = [
  {
    id: 'movie_scene',
    name: 'Movie Scene',
    prompt: `A cinematic double exposure digital artwork featuring a young man's side profile wearing sunglasses, seamlessly blended with a dramatic post-apocalyptic cityscape inside his silhouette. The inner silhouette shows the same man walking through a destroyed urban street with burning buildings, ruins, glowing embers, and fire all around. The lighting is moody and warm, with a fiery sunset casting golden highlights and deep shadows. The mood is heroic and introspective, emphasizing resilience and strength amidst chaos. High detail, realistic textures, 8K resolution, concept art style and Make sure face remains same and 100% reserved as reference image.`,
  },
  {
    id: 'ghibli',
    name: 'Ghibli Style',
    prompt: `Convert the image into a Ghibli style artwork. The character's face should be preserved 100% from the reference image, but rendered in the iconic, soft, and whimsical art style of Studio Ghibli. The background should be a lush, painterly landscape with vibrant colors and a sense of wonder.`,
  },
  {
    id: 'cartoon',
    name: 'Cartoon Style',
    prompt: `Transform the image into a modern cartoon style. The character's face must remain 100% recognizable from the reference image. Use bold outlines, vibrant flat colors, and simplified features for the body and background, similar to contemporary animated shows.`,
  },
  {
    id: 'polaroid',
    name: 'Polaroid',
    prompt: `Create an image that looks like a Polaroid photo of the person in the reference image. The face must be 100% preserved. The person should be set against a simple background of soft, white curtains with gentle light filtering through. The final image should have the characteristic Polaroid frame, slight fading, and warm, nostalgic tones.`,
  },
  {
    id: 'cloudy_chair',
    name: 'Cloudy Chair',
    prompt: `A cinematic studio photoshoot of the person from the reference image, comfortably reclining in a large fluffy cloud placed directly on the ground. The cloud is soft, voluminous, and vividly colored in a pastel blue, appearing like a natural cushion made of mist and cotton. The person is lying relaxed inside the cloud, as if sitting in a cozy armchair — legs slightly crossed, body leaned back, expression calm and peaceful. The entire subject (person + cloud) is perfectly centered in the frame, fully visible from head to toe. The background is a clean studio environment with a smooth gradient in a soft lavender color, evenly lit, with no visible edges or props. Lighting: soft cinematic studio lighting, diffused from multiple angles, creating smooth shadows and gentle highlights on the cloud texture. The atmosphere feels dreamy, surreal, and relaxing. The face must remain 100% the same as the reference image.`,
  },
  {
    id: 'standing_pose',
    name: 'Standing Pose',
    prompt: `In a minimalist black-walled studio, the person from the reference image leans against the wall wearing a camel-colored overcoat over a dark rollneck and fitted trousers. Pose: arms crossed, body slightly turned sideways. Expression: sharp, composed, lips pressed tight. A strip of side lighting highlights the outline of their figure, creating a moody silhouette. Make sure face remains same and 100% reserved.`,
  },
  {
    id: 'jurassic_guy',
    name: 'Jurassic Guy',
    prompt: `A breathtaking vertical cinematic climax where the prehistoric world reaches its peak. The person (with the same face from the provided photo) now stands fully inside the jungle, surrounded by towering dinosaurs. A T-Rex roars in the foreground, but instead of attacking, it walks past him like he is part of this world. A majestic Brachiosaurus bends its long neck close to him, and pterodactyls circle dramatically.`,
  },
  {
    id: 'studio_pic',
    name: 'Studio Pic',
    prompt: `Create a studio portrait of the same person (preserving the face 100%). They are wearing a light Green blazer and slim-fit trousers with white sneakers, and a white shirt slightly unbuttoned. They are seated on a tall swivel stool, with a gradient Green background and spotlight lighting, in the style of a fashion photoshoot.`,
  },
  {
    id: 'book_lover',
    name: 'Book Lover',
    prompt: `In an opulent, dimly-lit library lined with ancient tomes and dark wood shelves, the introspective person from the reference image sits with one leg crossed over the other in a green velvet armchair, reading an old book. A single golden desk lamp lights their face and hands, throwing long shadows across the polished floor. They're wearing casual clothing. Ultra-detailed 4K, warm cinematic tones, 50mm lens, shallow focus on hands and face, ambient shadows. The face must be 100% preserved.`,
  },
  {
    id: 'card_master',
    name: 'Card Master',
    prompt: JSON.stringify({
      scene_elements: {
        subject: { description: 'The person from the reference image.' },
        pose: 'A poised, confident stance, similar to a high-fashion model.',
        attire: { coat: 'A tailored black overcoat.', shirt: 'A crisp white crew-neck t-shirt.', pants: 'Form-fitting black jeans.' },
        environment: { setting: 'A surreal, towering, architectural space.', primary_material: 'Constructed entirely from giant playing cards.', structural_elements: 'Massive columns of stacked cards reaching towards the ceiling.', dynamic_elements: 'Some cards are floating and tumbling in mid-air, creating a sense of movement.' },
        lighting_and_atmosphere: { light_source: 'Dramatic beams of light streaming down from an unseen source above.', style: 'High-contrast, theatrical lighting.', effect: 'The light illuminates the person as the focal point and casts dynamic, elongated shadows through the layers of cards.' },
        mood: 'Avant-garde, surreal, and sophisticated.',
      },
      composition: { shot_type: 'Full-length portrait.', focus: 'Sharp focus on the subject, with a sense of immense scale in the background.' },
      style_reference: 'Face must be 100% preserved from the uploaded_image.',
    }),
  },
  {
    id: 'profile_pic',
    name: 'Profile Pic',
    prompt: JSON.stringify({
      Objective: 'Generate a vibrant, high-detail digital portrait illustration of the referenced character in a modern vector comic style, preserving the face 100%.',
      Art_Direction: { Style: 'Modern vector comic', Details: ['Clean, crisp line work', 'Strong and well-defined shadows', 'Reflective highlights on facial features', 'Dynamic brush stroke textures for added energy', 'Abstract dark background with splashes and dots'], Lighting: { Contrast: 'Balance warm and cool tones across the face', Purpose: 'Enhance depth and mood through color temperature contrast' }, Mood_Expression: { Expression: 'Cool and charismatic', Tone: 'Confident and engaging' } },
      Composition: { Focus: 'Character portrait centered with expressive lighting', Background: 'Dark, abstract textures that contrast with the illuminated face' },
      Technical_Parameters: { Resolution: 'High-detail suitable for digital illustration prints', Output_Format: { Type: 'Digital illustration', Style: 'Comic vector portrait', Color_Palette: 'Blend of warm (orange, yellow) and cool (blue, teal) tones' } },
    }),
  },
  {
    id: 'fire_ice',
    name: 'Fire & Ice',
    prompt: `Epic cinematic hyper-realistic portrait of me (from the attached photo, face 100% preserved), standing back to back in perfect symmetry. me on the left is engulfed in roaring flames, glowing embers swirling around his scorched leather jacket, illuminated by fiery orange light, look intense and unyielding. me on the right is drenched in cascading water, droplets flowing across his face and soaked jacket, glowing with icy blue tones, little smile on face. At the center where their backs meet, fire and water violently collide, creating a dramatic explosion of steam, sparks, and splashing droplets. symbolizing the eternal clash of heat and cold. Ultra-detailed skin textures, realistic elemental effects, cinematic 8K portrait photography with dramatic lighting contrast.`,
  },
];
