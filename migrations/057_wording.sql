-- 원래 문구 그대로인 글과 안내만 다듬는다. 직접 고친 내용은 바꾸지 않는다.
UPDATE posts SET body='<p>고객과 제품이 만나는 장면을 함께 그립니다.</p>' WHERE board='process' AND slug='process-0' AND body='<p>고객과 제품이 만나는 첫 장면을 함께 그립니다.</p>';
UPDATE posts SET excerpt='고객과 제품이 만나는 장면을 함께 그립니다.' WHERE board='process' AND slug='process-0' AND excerpt='고객과 제품이 만나는 첫 장면을 함께 그립니다.';
