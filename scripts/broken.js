// This file won't load because index.html used 'srcc' typo; but include a buggy version anyway
function broken() {
  // syntax error below
  if (true {
    console.log('broken');
  }
}
broken();
