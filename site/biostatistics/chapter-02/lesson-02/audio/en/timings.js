window.TIMINGS = {
 "intro": {
  "dur": 28.128,
  "marks": {
   "desk": 4.998,
   "pipe": 13.279,
   "lit": 21.795
  },
  "cues": [
   [
    0.1,
    "Chapter two, lesson two."
   ],
   [
    2.159,
    "Collecting, cleaning and analysing data."
   ],
   [
    4.998,
    "Picture a clinic's filing cabinet, and a nurse with a clipboard at the door."
   ],
   [
    9.295,
    "Somewhere between that clipboard and a decision, data take a journey."
   ],
   [
    13.279,
    "In lesson one we met the pipeline: sources, then collection, then cleaning, then analysis, then information, and then decisions."
   ],
   [
    21.795,
    "Today we walk the middle of it: how data are collected, how they are cleaned, and what we analyse them with."
   ]
  ]
 },
 "source": {
  "dur": 36.024,
  "marks": {
   "split": 0.1,
   "prim": 2.615,
   "sec": 11.573,
   "rule": 26.691
  },
  "cues": [
   [
    0.1,
    "Data can be sorted by where they come from."
   ],
   [
    2.615,
    "Primary data are collected first-hand, by you, for your own question."
   ],
   [
    7.185,
    "There are three ways: observation, interviewing, and a questionnaire."
   ],
   [
    11.573,
    "Secondary data already exist."
   ],
   [
    13.943,
    "Someone else collected them, and you use the documents: government publications, research articles, disease registries, census data, hospital and health service records, and patients' medical records."
   ],
   [
    26.691,
    "A simple test: did you gather it yourself, for this question?"
   ],
   [
    30.441,
    "Then it is primary."
   ],
   [
    31.938,
    "Did you take it from a document that was already there?"
   ],
   [
    34.516,
    "Then it is secondary."
   ]
  ]
 },
 "method": {
  "dur": 37.752,
  "marks": {
   "table": 0.1,
   "docs": 2.146,
   "obs": 9.842,
   "int": 19.321,
   "quest": 29.412
  },
  "cues": [
   [
    0.1,
    "Each method has its own tools."
   ],
   [
    2.146,
    "Using available data means working from documents, and the tools are data collection sheets, reports and official publications."
   ],
   [
    9.842,
    "Observation means watching and measuring."
   ],
   [
    12.433,
    "Its tools are a checklist, the eye, a watch, scales, a microscope, and pen and paper."
   ],
   [
    19.321,
    "Interviewing means asking people face to face."
   ],
   [
    22.446,
    "Its tools are a schedule, an agenda, a questionnaire, a recorder, and telephone or internet surveys."
   ],
   [
    29.412,
    "And the questionnaire itself comes in different types: structured, semi-structured, and open-ended."
   ],
   [
    35.467,
    "We will open those up in lesson three."
   ]
  ]
 },
 "q1": {
  "dur": 7.704,
  "marks": {},
  "cues": [
   [
    0.1,
    "Quick check."
   ],
   [
    1.183,
    "A researcher studies the hospital's patient records from last year."
   ],
   [
    5.167,
    "Is this primary or secondary data?"
   ]
  ]
 },
 "clean": {
  "dur": 85.992,
  "marks": {
   "raw": 0.1,
   "step1": 6.326,
   "step2": 29.946,
   "step3": 48.527,
   "step4": 57.081,
   "step5": 73.579
  },
  "cues": [
   [
    0.1,
    "Now the data are collected, but they are not ready."
   ],
   [
    3.201,
    "Here are eight rows from a clinic, typed in by hand."
   ],
   [
    6.326,
    "Step one: check for errors."
   ],
   [
    8.553,
    "Look for missing values, out-of-range values, impossible or inconsistent values, and duplicate records."
   ],
   [
    15.636,
    "Here one age is missing."
   ],
   [
    17.185,
    "One age says two hundred and forty years."
   ],
   [
    19.92,
    "One row says male in full while the others say M."
   ],
   [
    22.993,
    "One weight is one hundred and fifty-four, which is pounds, not kilograms."
   ],
   [
    27.732,
    "And patient two appears twice."
   ],
   [
    29.946,
    "Step two: correct or handle the errors."
   ],
   [
    32.758,
    "Fix the typing mistakes: the age was meant to be twenty-four."
   ],
   [
    36.678,
    "Decide how to handle missing data: delete it or impute it, which means fill in an estimate."
   ],
   [
    42.003,
    "Standardize formats and units, so the weight becomes about seventy kilograms."
   ],
   [
    46.899,
    "And remove the duplicate."
   ],
   [
    48.527,
    "Step three: ensure consistency."
   ],
   [
    51.04,
    "Use the same codes and labels, the same data types, and the same units across the whole dataset."
   ],
   [
    57.081,
    "Step four: validate."
   ],
   [
    59.086,
    "Review summary statistics, and investigate unusual values."
   ],
   [
    63.188,
    "Watch what happens to the mean age."
   ],
   [
    65.206,
    "With the errors in, it is nearly seventy years."
   ],
   [
    68.045,
    "After cleaning, it is under thirty-seven."
   ],
   [
    70.506,
    "A single typing slip nearly doubled the average."
   ],
   [
    73.579,
    "Step five: finalize."
   ],
   [
    75.844,
    "Make sure the data are complete, accurate and consistent, recode variables if necessary, document all changes made, and prepare the dataset for analysis."
   ]
  ]
 },
 "q2": {
  "dur": 7.296,
  "marks": {},
  "cues": [
   [
    0.1,
    "Quick check."
   ],
   [
    1.183,
    "Someone notices that one patient's age is two hundred and forty years."
   ],
   [
    5.506,
    "Which cleaning step is this?"
   ]
  ]
 },
 "code": {
  "dur": 55.392,
  "marks": {
   "why": 0.1,
   "assign": 7.719,
   "book": 16.014,
   "apply": 33.865,
   "check": 44.295
  },
  "cues": [
   [
    0.1,
    "One more job before analysis: coding."
   ],
   [
    2.889,
    "Software works best with numbers, so we give each category a numerical code."
   ],
   [
    7.719,
    "Step one, assign codes."
   ],
   [
    10.011,
    "For gender, male is one and female is two."
   ],
   [
    13.227,
    "Use the same scheme across the whole dataset."
   ],
   [
    16.014,
    "Step two, create a codebook."
   ],
   [
    18.162,
    "It lists every variable, its codes and its labels, and it includes a code for missing values, such as nine or ninety-nine."
   ],
   [
    25.831,
    "For marital status, single is one, married is two, divorced is three, widowed is four, and missing is nine."
   ],
   [
    33.865,
    "Step three, apply the codes."
   ],
   [
    36.222,
    "Replace the text in the dataset with the numbers."
   ],
   [
    38.995,
    "In this table, patient five has a nine for marital status, so that answer is missing."
   ],
   [
    44.295,
    "Step four, check and validate."
   ],
   [
    46.873,
    "Make sure every category has a valid code, look for coding errors and out-of-range values, and verify that the coded data match the original."
   ]
  ]
 },
 "tools": {
  "dur": 43.008,
  "marks": {
   "ana": 0.1,
   "pk1": 9.972,
   "pk2": 14.985,
   "pk3": 19.907,
   "pk4": 23.383,
   "pk5": 28.019,
   "pk6": 31.339,
   "out": 37.641
  },
  "cues": [
   [
    0.1,
    "Now the last stop, analysis."
   ],
   [
    2.485,
    "In the past, people analysed data by hand."
   ],
   [
    5.584,
    "No more hand-made analysis."
   ],
   [
    7.68,
    "Several packages are now available."
   ],
   [
    9.972,
    "SPSS is widely used for statistical analysis in health research."
   ],
   [
    14.985,
    "Stata is powerful for epidemiological and biostatistical analysis."
   ],
   [
    19.907,
    "Minitab is user-friendly, and good for quality control."
   ],
   [
    23.383,
    "SAS handles advanced analysis of large and complex datasets."
   ],
   [
    28.019,
    "Epi Info was designed for epidemiological data."
   ],
   [
    31.339,
    "And there are many other tools, including R, Python, Excel, and online analysis."
   ],
   [
    37.641,
    "Whatever you use, the quality of the answer depends on the quality of the cleaned data you feed in."
   ]
  ]
 },
 "wrap": {
  "dur": 26.736,
  "marks": {
   "w1": 0.1,
   "w2": 10.975,
   "w3": 18.318,
   "w4": 21.521
  },
  "cues": [
   [
    0.1,
    "Let's put the pipeline together."
   ],
   [
    2.016,
    "Sources feed collection."
   ],
   [
    3.748,
    "Primary data come from observation, interviewing and questionnaires."
   ],
   [
    8.006,
    "Secondary data come from existing documents."
   ],
   [
    10.975,
    "Collected data go through five cleaning steps: check, correct, make consistent, validate, finalize."
   ],
   [
    18.318,
    "Categories are coded as numbers, with a codebook."
   ],
   [
    21.521,
    "Then software analyses the clean data, and the result is information for decisions."
   ]
  ]
 },
 "final1": {
  "dur": 5.64,
  "marks": {},
  "cues": [
   [
    0.1,
    "Chapter practice."
   ],
   [
    1.626,
    "Seven questions on collecting, cleaning and analysing data."
   ]
  ]
 },
 "finish": {
  "dur": 3.72,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    1.092,
    "That's the end of chapter two, lesson two."
   ]
  ]
 }
};
