{
  const handleSubmitForm = e => {
    const $form = e.currentTarget;
    if (!$form.checkValidity()) {
      e.preventDefault();

      const inputs = document.querySelectorAll(`.input`);
      inputs.forEach($input => showValidationInfo($input));

      const $select = document.querySelector(`#use-shards`);
      showValidationInfo($select);

      const $checkbox = document.querySelector(`input[name="agree"]`);
      showValidationInfo($checkbox);
    }
  };

  const handleInputField = e => {
    const $input = e.currentTarget;
    const $error = $input.parentElement.querySelector(`.error`);
    if ($input.checkValidity()) {
      $error.textContent = ``;
    }
  };

  const showTypeMismatch = type => {
    switch (type) {
      case `email`:
        return `email address`;
      case `url`:
        return `website URL`;
      case `tel`:
        return `telephone number`;
    }
  };

  const showValidationInfo = $input => {
    const $error = $input.parentElement.querySelector(`.error`);
    if (!$error) return;

    
    if ($input.tagName === `SELECT`) {
      if ($input.value === ``) {
        $error.textContent = `This field is mandatory. Please choose an option.`;
        return;
      } else {
        $error.textContent = ``;
        return;
      }
    }

    if ($input.type === `checkbox`) {
      if (!$input.checked) {
        $error.textContent = `Please accept the terms and conditions.`;
        return;
      } else {
        $error.textContent = ``;
        return;
      }
    }

    // TEXT / EMAIL / TEL INPUTS
    if ($input.validity.valueMissing) {
      $error.textContent = `This field is mandatory. Please fill it in.`;
    } else if ($input.validity.typeMismatch) {
      $error.textContent = `Please enter a valid ${showTypeMismatch($input.getAttribute(`type`))}.`;
    } else if ($input.validity.tooLong) {
      $error.textContent = `Please enter no more than ${$input.getAttribute(`maxlength`)} characters.`;
    } else if ($input.validity.tooShort) {
      $error.textContent = `Please enter at least ${$input.getAttribute(`minlength`)} characters.`;
    } else if ($input.validity.rangeUnderflow) {
      $error.textContent = `The value must be at least ${$input.getAttribute(`min`)}.`;
    } else if ($input.validity.rangeOverflow) {
      $error.textContent = `The value must be less than ${$input.getAttribute(`max`)}.`;
    } else {
      $error.textContent = ``;
    }
  };

  const handleBlurInput = e => {
    showValidationInfo(e.currentTarget);
  };

  const init = () => {
    const $form = document.querySelector(`form`);
    $form.noValidate = true;
    $form.addEventListener(`submit`, handleSubmitForm);

    const inputs = document.querySelectorAll(`.input`);
    inputs.forEach($input => {
      $input.addEventListener(`blur`, handleBlurInput);
      $input.addEventListener(`input`, handleInputField);
    });

    const $select = document.querySelector(`#use-shards`);
    $select.addEventListener(`blur`, handleBlurInput);
    $select.addEventListener(`input`, handleInputField);

    const $checkbox = document.querySelector(`input[name="agree"]`);
    $checkbox.addEventListener(`change`, handleBlurInput);
  };

  init();
}
